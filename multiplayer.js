// WebRTC P2P Online Multiplayer Engine (2-4 Players, Star Topology + Firestore Signaling)
// Uses existing Firebase app ('fishgame-a56d6') for ephemeral signaling only; gameplay runs P2P over DataChannels.

import { getApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  collection,
  addDoc,
  getDocs,
  onSnapshot
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const ICE_SERVERS = [
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' }
];

const ROOM_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Excludes ambiguous 0/O/1/I
const MAX_PLAYERS = 4;
const ROOM_TTL_MS = 2 * 60 * 60 * 1000;

export function sanitizeRoomCode(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return cleaned.length === 4 ? cleaned : null;
}

export function generateRoomCode() {
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
  }
  return out;
}

function makePeerId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return 'p_' + crypto.randomUUID().slice(0, 10);
  }
  return 'p_' + Math.random().toString(36).slice(2, 12);
}

function getDb() {
  return getFirestore(getApp());
}

const localId = makePeerId();
let role = null; // 'host' | 'guest' | null
let roomCode = null;
let roomMode = 'coop'; // 'coop' | 'pvp'
let roomLevel = 0;     // 0: Baltic, 1: North Sea, 2: Atlantic (used as starting arena for PvP)
let status = 'idle';   // 'idle' | 'connecting' | 'lobby' | 'playing' | 'error'
let errorMsg = null;

let localProfile = { name: 'PLAYER', fishId: 'herring', paletteId: 'natural' };
let members = []; // [{ id, slot, name, fishId, paletteId, isHost, connected }]

// Host state: Map<guestId, { pc, ctrlCh, stateCh, pendingIce, remoteSet, input, unsubIce }>
const hostPeers = new Map();
let hostUnsubSignals = null;

// Guest state
let guestPc = null;
let guestCtrlCh = null;
let guestStateCh = null;
let guestUnsubSig = null;
let guestUnsubHostIce = null;

const listeners = new Set();

function emit(type, payload) {
  for (const cb of listeners) {
    try { cb(type, payload); } catch (_) {}
  }
}

function getShareUrl(code) {
  try {
    const u = new URL(window.location.href);
    u.search = '';
    u.hash = '';
    u.searchParams.set('room', code);
    return u.toString();
  } catch (_) {
    return `https://kala.jogi.ee/?room=${code}`;
  }
}

function rebuildHostMembers() {
  const list = [{
    id: localId,
    slot: 0,
    name: localProfile.name,
    fishId: localProfile.fishId,
    paletteId: localProfile.paletteId,
    isHost: true,
    connected: true
  }];
  let slot = 1;
  for (const [gid, p] of hostPeers.entries()) {
    list.push({
      id: gid,
      slot: slot++,
      name: p.profile.name || `P${slot}`,
      fishId: p.profile.fishId || 'herring',
      paletteId: p.profile.paletteId || 'natural',
      isHost: false,
      connected: Boolean(p.ctrlCh && p.ctrlCh.readyState === 'open')
    });
  }
  members = list;
  broadcastCtrl({
    type: 'lobby',
    code: roomCode,
    mode: roomMode,
    level: roomLevel,
    members
  });
  emit('state', getState());
}

function sendOnChannel(ch, obj) {
  if (!ch || ch.readyState !== 'open') return false;
  try {
    ch.send(JSON.stringify(obj));
    return true;
  } catch (_) {
    return false;
  }
}

function broadcastCtrl(msg, excludeId = null) {
  for (const [gid, p] of hostPeers.entries()) {
    if (gid === excludeId) continue;
    sendOnChannel(p.ctrlCh, msg);
  }
}

function broadcastSnapshot(snap) {
  if (role !== 'host') return;
  const raw = JSON.stringify(snap);
  for (const p of hostPeers.values()) {
    if (p.stateCh && p.stateCh.readyState === 'open') {
      try { p.stateCh.send(raw); } catch (_) {}
    }
  }
}

function sendCtrlToHost(msg) {
  if (role !== 'guest') return false;
  return sendOnChannel(guestCtrlCh, msg);
}

function sendInputToHost(inp) {
  if (role !== 'guest') return false;
  const payload = {
    dx: Math.round((inp.dx || 0) * 100) / 100,
    dy: Math.round((inp.dy || 0) * 100) / 100,
    dash: Boolean(inp.dash)
  };
  // Use reliable channel if dashing so dash edge is never lost; unreliable channel for smooth continuous movement
  if (payload.dash && guestCtrlCh && guestCtrlCh.readyState === 'open') {
    return sendOnChannel(guestCtrlCh, { type: 'inp', ...payload });
  }
  return sendOnChannel(guestStateCh, payload);
}

function getPeerInput(peerId) {
  const p = hostPeers.get(peerId);
  if (!p) return { dx: 0, dy: 0, dash: false };
  const out = { dx: p.input.dx || 0, dy: p.input.dy || 0, dash: Boolean(p.input.dash) };
  p.input.dash = false;
  return out;
}

function closeHostPeer(guestId) {
  const p = hostPeers.get(guestId);
  if (!p) return;
  try { if (p.unsubIce) p.unsubIce(); } catch (_) {}
  try { if (p.ctrlCh) p.ctrlCh.close(); } catch (_) {}
  try { if (p.stateCh) p.stateCh.close(); } catch (_) {}
  try { if (p.pc) p.pc.close(); } catch (_) {}
  hostPeers.delete(guestId);
  if (role === 'host') {
    rebuildHostMembers();
    emit('peer_left', { id: guestId });
  }
}

async function cleanupFirestoreRoom(code) {
  if (!code) return;
  try {
    const db = getDb();
    const sigCol = collection(db, 'rooms', code, 'signals');
    const sigSnap = await getDocs(sigCol);
    for (const sdoc of sigSnap.docs) {
      for (const subName of ['guestIce', 'hostIce']) {
        const iceSnap = await getDocs(collection(db, 'rooms', code, 'signals', sdoc.id, subName));
        for (const idoc of iceSnap.docs) await deleteDoc(idoc.ref);
      }
      await deleteDoc(sdoc.ref);
    }
    await deleteDoc(doc(db, 'rooms', code));
  } catch (_) {}
}

async function leaveRoom() {
  const wasHost = role === 'host';
  const oldCode = roomCode;

  if (hostUnsubSignals) {
    try { hostUnsubSignals(); } catch (_) {}
    hostUnsubSignals = null;
  }
  for (const gid of [...hostPeers.keys()]) {
    closeHostPeer(gid);
  }
  hostPeers.clear();

  if (guestUnsubSig) { try { guestUnsubSig(); } catch (_) {} guestUnsubSig = null; }
  if (guestUnsubHostIce) { try { guestUnsubHostIce(); } catch (_) {} guestUnsubHostIce = null; }
  try { if (guestCtrlCh) guestCtrlCh.close(); } catch (_) {}
  try { if (guestStateCh) guestStateCh.close(); } catch (_) {}
  try { if (guestPc) guestPc.close(); } catch (_) {}
  guestCtrlCh = null;
  guestStateCh = null;
  guestPc = null;

  role = null;
  roomCode = null;
  status = 'idle';
  errorMsg = null;
  members = [];
  emit('state', getState());

  if (wasHost && oldCode) {
    cleanupFirestoreRoom(oldCode);
  }
}

async function handleIncomingGuestSignal(db, code, guestId, data) {
  if (role !== 'host' || !data || !data.offer || hostPeers.has(guestId)) return;
  if (hostPeers.size >= MAX_PLAYERS - 1) return;

  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  const peerRec = {
    pc,
    ctrlCh: null,
    stateCh: null,
    pendingIce: [],
    remoteSet: false,
    unsubIce: null,
    profile: {
      name: String(data.name || 'GUEST').slice(0, 12).toUpperCase(),
      fishId: data.fishId || 'herring',
      paletteId: data.paletteId || 'natural'
    },
    input: { dx: 0, dy: 0, dash: false }
  };
  hostPeers.set(guestId, peerRec);
  rebuildHostMembers();

  const hostIceCol = collection(db, 'rooms', code, 'signals', guestId, 'hostIce');
  pc.onicecandidate = evt => {
    if (evt.candidate) {
      addDoc(hostIceCol, evt.candidate.toJSON()).catch(() => {});
    }
  };

  pc.onconnectionstatechange = () => {
    const st = pc.connectionState;
    if (st === 'failed' || st === 'closed' || st === 'disconnected') {
      closeHostPeer(guestId);
    }
  };

  pc.ondatachannel = evt => {
    const ch = evt.channel;
    if (ch.label === 'ctrl') {
      peerRec.ctrlCh = ch;
      ch.onopen = () => {
        rebuildHostMembers();
      };
      ch.onclose = () => {
        closeHostPeer(guestId);
      };
      ch.onmessage = e => {
        let msg;
        try { msg = JSON.parse(e.data); } catch (_) { return; }
        if (msg.type === 'profile') {
          peerRec.profile = {
            name: String(msg.name || peerRec.profile.name).slice(0, 12).toUpperCase(),
            fishId: msg.fishId || peerRec.profile.fishId,
            paletteId: msg.paletteId || peerRec.profile.paletteId
          };
          rebuildHostMembers();
        } else if (msg.type === 'inp') {
          peerRec.input.dx = Number(msg.dx) || 0;
          peerRec.input.dy = Number(msg.dy) || 0;
          if (msg.dash) peerRec.input.dash = true;
        } else {
          emit('ctrl', { from: guestId, msg });
        }
      };
    } else if (ch.label === 'state') {
      peerRec.stateCh = ch;
      ch.onmessage = e => {
        try {
          const inp = JSON.parse(e.data);
          peerRec.input.dx = Number(inp.dx) || 0;
          peerRec.input.dy = Number(inp.dy) || 0;
          if (inp.dash) peerRec.input.dash = true;
        } catch (_) {}
      };
    }
  };

  try {
    await pc.setRemoteDescription(new RTCSessionDescription(data.offer));
    peerRec.remoteSet = true;
    for (const c of peerRec.pendingIce) {
      await pc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {});
    }
    peerRec.pendingIce = [];

    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await setDoc(
      doc(db, 'rooms', code, 'signals', guestId),
      { answer: { type: answer.type, sdp: answer.sdp } },
      { merge: true }
    );

    const guestIceCol = collection(db, 'rooms', code, 'signals', guestId, 'guestIce');
    peerRec.unsubIce = onSnapshot(guestIceCol, snap => {
      snap.docChanges().forEach(chg => {
        if (chg.type !== 'added') return;
        const cand = chg.doc.data();
        if (peerRec.remoteSet) {
          pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
        } else {
          peerRec.pendingIce.push(cand);
        }
      });
    });
  } catch (err) {
    console.warn('[mp] host handshake error:', err);
    closeHostPeer(guestId);
  }
}

async function hostRoom(profile = {}) {
  await leaveRoom();
  localProfile = {
    name: String(profile.name || 'HOST').slice(0, 12).toUpperCase(),
    fishId: profile.fishId || 'herring',
    paletteId: profile.paletteId || 'natural'
  };
  roomMode = profile.mode === 'pvp' ? 'pvp' : 'coop';
  roomLevel = Number.isInteger(profile.level) ? profile.level : 0;
  status = 'connecting';
  errorMsg = null;
  role = 'host';
  emit('state', getState());

  try {
    const db = getDb();
    let code = generateRoomCode();
    // Avoid colliding with a live recent room
    for (let tries = 0; tries < 4; tries++) {
      const existing = await getDoc(doc(db, 'rooms', code));
      if (!existing.exists() || (Date.now() - (existing.data().createdAt || 0)) > ROOM_TTL_MS) break;
      code = generateRoomCode();
    }
    roomCode = code;
    await setDoc(doc(db, 'rooms', code), {
      code,
      hostId: localId,
      mode: roomMode,
      level: roomLevel,
      status: 'lobby',
      maxPlayers: MAX_PLAYERS,
      createdAt: Date.now()
    });

    status = 'lobby';
    rebuildHostMembers();

    const sigCol = collection(db, 'rooms', code, 'signals');
    hostUnsubSignals = onSnapshot(sigCol, snap => {
      snap.docChanges().forEach(chg => {
        if (chg.type === 'added' || chg.type === 'modified') {
          const d = chg.doc.data();
          if (d && d.offer && !d.answer) {
            handleIncomingGuestSignal(db, code, chg.doc.id, d);
          }
        }
      });
    }, err => {
      console.warn('[mp] host signal watch failed:', err);
      errorMsg = 'firestore_rules';
      status = 'error';
      emit('state', getState());
    });

    return { ok: true, code, url: getShareUrl(code) };
  } catch (err) {
    console.warn('[mp] hostRoom failed:', err);
    role = null;
    roomCode = null;
    status = 'error';
    errorMsg = err && err.code === 'permission-denied' ? 'firestore_rules' : 'host_failed';
    emit('state', getState());
    return { ok: false, error: errorMsg };
  }
}

async function joinRoom(rawCode, profile = {}) {
  const code = sanitizeRoomCode(rawCode);
  if (!code) {
    errorMsg = 'invalid_code';
    status = 'error';
    emit('state', getState());
    return { ok: false, error: 'invalid_code' };
  }

  await leaveRoom();
  localProfile = {
    name: String(profile.name || 'PLAYER').slice(0, 12).toUpperCase(),
    fishId: profile.fishId || 'herring',
    paletteId: profile.paletteId || 'natural'
  };
  role = 'guest';
  roomCode = code;
  status = 'connecting';
  errorMsg = null;
  emit('state', getState());

  try {
    const db = getDb();
    const roomRef = doc(db, 'rooms', code);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) {
      role = null;
      roomCode = null;
      status = 'error';
      errorMsg = 'room_not_found';
      emit('state', getState());
      return { ok: false, error: 'room_not_found' };
    }
    const rData = snap.data();
    if (Date.now() - (rData.createdAt || 0) > ROOM_TTL_MS) {
      role = null;
      roomCode = null;
      status = 'error';
      errorMsg = 'room_expired';
      emit('state', getState());
      return { ok: false, error: 'room_expired' };
    }
    roomMode = rData.mode === 'pvp' ? 'pvp' : 'coop';
    roomLevel = Number.isInteger(rData.level) ? rData.level : 0;

    guestPc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    const pendingHostIce = [];
    let remoteAnswerSet = false;

    guestCtrlCh = guestPc.createDataChannel('ctrl', { ordered: true });
    guestStateCh = guestPc.createDataChannel('state', { ordered: false, maxRetransmits: 0 });

    guestCtrlCh.onopen = () => {
      status = 'lobby';
      errorMsg = null;
      sendCtrlToHost({ type: 'profile', ...localProfile });
      emit('state', getState());
    };

    guestCtrlCh.onclose = () => {
      if (role === 'guest') {
        status = 'error';
        errorMsg = 'host_disconnected';
        emit('disconnect', { reason: 'host_disconnected' });
        emit('state', getState());
      }
    };

    guestCtrlCh.onmessage = e => {
      let msg;
      try { msg = JSON.parse(e.data); } catch (_) { return; }
      if (msg.type === 'lobby') {
        roomMode = msg.mode === 'pvp' ? 'pvp' : 'coop';
        if (Number.isInteger(msg.level)) roomLevel = msg.level;
        members = Array.isArray(msg.members) ? msg.members : members;
        if (status === 'connecting') status = 'lobby';
        emit('state', getState());
      } else {
        if (msg.type === 'start') status = 'playing';
        else if (msg.type === 'return_lobby') status = 'lobby';
        emit('ctrl', { from: 'host', msg });
      }
    };

    guestStateCh.onmessage = e => {
      try {
        const snapObj = JSON.parse(e.data);
        emit('snapshot', snapObj);
      } catch (_) {}
    };

    guestPc.onconnectionstatechange = () => {
      if (!guestPc) return;
      const st = guestPc.connectionState;
      if (st === 'failed' || st === 'closed') {
        if (role === 'guest') {
          status = 'error';
          errorMsg = 'connection_failed';
          emit('disconnect', { reason: 'connection_failed' });
          emit('state', getState());
        }
      }
    };

    const guestIceCol = collection(db, 'rooms', code, 'signals', localId, 'guestIce');
    guestPc.onicecandidate = evt => {
      if (evt.candidate) {
        addDoc(guestIceCol, evt.candidate.toJSON()).catch(() => {});
      }
    };

    const offer = await guestPc.createOffer();
    await guestPc.setLocalDescription(offer);

    const sigRef = doc(db, 'rooms', code, 'signals', localId);
    await setDoc(sigRef, {
      guestId: localId,
      name: localProfile.name,
      fishId: localProfile.fishId,
      paletteId: localProfile.paletteId,
      offer: { type: offer.type, sdp: offer.sdp },
      createdAt: Date.now()
    });

    guestUnsubSig = onSnapshot(sigRef, async s => {
      if (!guestPc || remoteAnswerSet) return;
      const d = s.data();
      if (d && d.answer) {
        remoteAnswerSet = true;
        try {
          await guestPc.setRemoteDescription(new RTCSessionDescription(d.answer));
          for (const c of pendingHostIce) {
            await guestPc.addIceCandidate(new RTCIceCandidate(c)).catch(() => {});
          }
          pendingHostIce.length = 0;
        } catch (err) {
          console.warn('[mp] guest setRemoteDescription failed:', err);
        }
      }
    });

    const hostIceCol = collection(db, 'rooms', code, 'signals', localId, 'hostIce');
    guestUnsubHostIce = onSnapshot(hostIceCol, s => {
      s.docChanges().forEach(chg => {
        if (chg.type !== 'added' || !guestPc) return;
        const cand = chg.doc.data();
        if (remoteAnswerSet) {
          guestPc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
        } else {
          pendingHostIce.push(cand);
        }
      });
    });

    return { ok: true, code };
  } catch (err) {
    console.warn('[mp] joinRoom failed:', err);
    role = null;
    roomCode = null;
    status = 'error';
    errorMsg = err && err.code === 'permission-denied' ? 'firestore_rules' : 'join_failed';
    emit('state', getState());
    return { ok: false, error: errorMsg };
  }
}

function setMode(nextMode) {
  if (role !== 'host') return;
  roomMode = nextMode === 'pvp' ? 'pvp' : 'coop';
  try {
    setDoc(doc(getDb(), 'rooms', roomCode), { mode: roomMode }, { merge: true }).catch(() => {});
  } catch (_) {}
  rebuildHostMembers();
}

function setLevel(nextLevel) {
  if (role !== 'host') return;
  roomLevel = ((nextLevel % 3) + 3) % 3;
  try {
    setDoc(doc(getDb(), 'rooms', roomCode), { level: roomLevel }, { merge: true }).catch(() => {});
  } catch (_) {}
  rebuildHostMembers();
}

function setPlaying(isPlaying) {
  status = isPlaying ? 'playing' : 'lobby';
  if (role === 'host' && roomCode) {
    try {
      setDoc(doc(getDb(), 'rooms', roomCode), { status }, { merge: true }).catch(() => {});
    } catch (_) {}
  }
  emit('state', getState());
}

function updateLocalProfile(next) {
  localProfile = {
    name: String(next.name || localProfile.name).slice(0, 12).toUpperCase(),
    fishId: next.fishId || localProfile.fishId,
    paletteId: next.paletteId || localProfile.paletteId
  };
  if (role === 'host') {
    rebuildHostMembers();
  } else if (role === 'guest') {
    sendCtrlToHost({ type: 'profile', ...localProfile });
  }
}

function getState() {
  return {
    active: role !== null,
    role,
    code: roomCode,
    url: roomCode ? getShareUrl(roomCode) : null,
    mode: roomMode,
    level: roomLevel,
    status,
    error: errorMsg,
    localId,
    members: members.map(m => ({ ...m }))
  };
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    if (role === 'host' && roomCode) {
      cleanupFirestoreRoom(roomCode);
    }
  });
}

window.__fishMP = {
  hostRoom,
  joinRoom,
  leaveRoom,
  setMode,
  setLevel,
  setPlaying,
  updateLocalProfile,
  getState,
  broadcastCtrl,
  broadcastSnapshot,
  sendCtrlToHost,
  sendInputToHost,
  getPeerInput,
  sanitizeRoomCode,
  onEvent(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }
};

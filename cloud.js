// Firebase Cloud Saves + Hardened Global Leaderboard Bridge (ES Module, no build step)
// Real-time cross-device sync via Firestore onSnapshot + conflict-free pearl-delta merging.

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyArJndKiGWxH3HTrsy0VRo2QwzNGdha4vs',
  authDomain: 'fishgame-a56d6.firebaseapp.com',
  projectId: 'fishgame-a56d6',
  storageBucket: 'fishgame-a56d6.firebasestorage.app',
  messagingSenderId: '680867977213',
  appId: '1:680867977213:web:ac729b84bc7b9322182b94'
};

const LINKED_UID_KEY = 'kalamang_cloud_uid_v1';
const PEARL_DELTA_KEY = 'kalamang_pearl_delta_v1';
const DEVICE_ID_KEY = 'kalamang_device_id_v1';

function getDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = 'dev_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch (_) {
    return 'dev_' + Math.random().toString(36).slice(2, 10);
  }
}

const LOCAL_DEVICE_ID = getDeviceId();

export function sanitizeTag(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,12}$/.test(cleaned)) return null;
  return cleaned;
}

function unionBoolMaps(a, b) {
  const out = {};
  const srcA = a && typeof a === 'object' ? a : {};
  const srcB = b && typeof b === 'object' ? b : {};
  for (const k of Object.keys(srcA)) if (srcA[k]) out[k] = true;
  for (const k of Object.keys(srcB)) if (srcB[k]) out[k] = true;
  return out;
}

function maxNumMaps(a, b) {
  const out = {};
  const srcA = a && typeof a === 'object' ? a : {};
  const srcB = b && typeof b === 'object' ? b : {};
  const keys = new Set([...Object.keys(srcA), ...Object.keys(srcB)]);
  for (const k of keys) {
    const va = Number(srcA[k]) || 0;
    const vb = Number(srcB[k]) || 0;
    out[k] = Math.max(va, vb);
  }
  return out;
}

function readPendingPearlDelta() {
  try {
    const v = Number(localStorage.getItem(PEARL_DELTA_KEY));
    return Number.isFinite(v) ? v : 0;
  } catch (_) {
    return 0;
  }
}

function writePendingPearlDelta(val) {
  try {
    const n = Number.isFinite(val) ? Math.round(val) : 0;
    if (n === 0) localStorage.removeItem(PEARL_DELTA_KEY);
    else localStorage.setItem(PEARL_DELTA_KEY, String(n));
  } catch (_) {}
}

// Conflict-safe cross-device merge:
// - Unlocks, palettes, achievements, codex, bosses -> set union (never lost)
// - Upgrades, species eaten, records -> per-key Math.max (never regressed)
// - Pearls -> applies local pending earned/spent delta on top of latest remote balance (no split state!)
export function mergeSaveData(local, remote, alreadyLinkedSameUid = false, pendingPearlDelta = 0) {
  if (!remote || typeof remote !== 'object') return { ...local };
  const lRev = Number(local.cloudRev) || 0;
  const rRev = Number(remote.cloudRev) || 0;
  const lTime = Number(local.updatedAt) || 0;
  const rTime = Number(remote.updatedAt) || 0;
  const remoteNewer = rRev > lRev || (rRev === lRev && rTime > lTime);

  const lPearls = Math.max(0, Number(local.pearls) || 0);
  const rPearls = Math.max(0, Number(remote.pearls) || 0);
  const delta = Number.isFinite(pendingPearlDelta) ? pendingPearlDelta : 0;

  let pearls;
  if (!alreadyLinkedSameUid) {
    // First-time linking a device to this Google account: keep the larger balance + any fresh local earnings
    pearls = Math.max(lPearls, rPearls + Math.max(0, delta));
  } else if (delta !== 0) {
    // Apply exact local earned/spent pearl delta onto authoritative cloud balance
    pearls = Math.max(0, rPearls + delta);
  } else {
    // No unsynced local pearl mutations -> authoritative cloud balance wins when remote has progressed
    pearls = remoteNewer ? rPearls : lPearls;
  }

  const localTag = sanitizeTag(local.playerTag);
  const remoteTag = sanitizeTag(remote.playerTag);
  const playerTag = remoteNewer ? (remoteTag || localTag) : (localTag || remoteTag);

  return {
    ...local,
    lang: local.lang || remote.lang || null,
    pearls,
    totalRuns: Math.max(Number(local.totalRuns) || 0, Number(remote.totalRuns) || 0),
    bestMass: Math.max(Number(local.bestMass) || 0, Number(remote.bestMass) || 0),
    victories: Math.max(Number(local.victories) || 0, Number(remote.victories) || 0),
    totalEaten: Math.max(Number(local.totalEaten) || 0, Number(remote.totalEaten) || 0),
    totalTailBites: Math.max(Number(local.totalTailBites) || 0, Number(remote.totalTailBites) || 0),
    bossSwallows: Math.max(Number(local.bossSwallows) || 0, Number(remote.bossSwallows) || 0),
    bossesSwallowed: unionBoolMaps(local.bossesSwallowed, remote.bossesSwallowed),
    bestEndlessSec: Math.max(Number(local.bestEndlessSec) || 0, Number(remote.bestEndlessSec) || 0),
    endlessBossKills: Math.max(Number(local.endlessBossKills) || 0, Number(remote.endlessBossKills) || 0),
    herringVictory: Boolean(local.herringVictory || remote.herringVictory),
    upgrades: maxNumMaps(local.upgrades, remote.upgrades),
    discovered: unionBoolMaps(local.discovered, remote.discovered),
    seenBosses: unionBoolMaps(local.seenBosses, remote.seenBosses),
    bossesDefeated: unionBoolMaps(local.bossesDefeated, remote.bossesDefeated),
    unlockedFish: unionBoolMaps(local.unlockedFish, remote.unlockedFish),
    unlockedPalettes: unionBoolMaps(local.unlockedPalettes, remote.unlockedPalettes),
    eatenBySpecies: maxNumMaps(local.eatenBySpecies, remote.eatenBySpecies),
    achievements: unionBoolMaps(local.achievements, remote.achievements),
    tutorialSeen: Boolean(local.tutorialSeen || remote.tutorialSeen),
    selectedFish: (remoteNewer ? remote.selectedFish : local.selectedFish) || 'herring',
    selectedPalette: (remoteNewer ? remote.selectedPalette : local.selectedPalette) || 'natural',
    playerTag: playerTag || null,
    cloudRev: Math.max(lRev, rRev),
    updatedAt: Math.max(lTime, rTime)
  };
}

let app = null;
let auth = null;
let db = null;
let googleProvider = null;

let currentUser = null;
let status = 'signed_out'; // 'signed_out' | 'syncing' | 'synced' | 'error'
let lastError = null;
let saveDebounceTimer = null;
let activeRunToken = null;
let leaderboardCache = { rows: [], fetchedAt: 0, loading: false, error: null };

let initialSyncDone = false;
let syncInFlight = false;
let needsPushAfterSync = false;
let unsubSaveDoc = null;
let lastKnownCloudRev = 0;

const listeners = new Set();
let getLocalSaveFn = null;
let applyMergedSaveFn = null;

function notify() {
  for (const cb of listeners) {
    try { cb(); } catch (_) {}
  }
}

function setStatus(next, err = null) {
  status = next;
  lastError = err;
  notify();
}

function buildCleanSavePayload(save, nextRev) {
  return {
    lang: save.lang || null,
    pearls: Math.max(0, Number(save.pearls) || 0),
    totalRuns: Number(save.totalRuns) || 0,
    bestMass: Number(save.bestMass) || 0,
    victories: Number(save.victories) || 0,
    totalEaten: Number(save.totalEaten) || 0,
    totalTailBites: Number(save.totalTailBites) || 0,
    bossSwallows: Number(save.bossSwallows) || 0,
    bossesSwallowed: save.bossesSwallowed || {},
    bestEndlessSec: Number(save.bestEndlessSec) || 0,
    endlessBossKills: Number(save.endlessBossKills) || 0,
    herringVictory: Boolean(save.herringVictory),
    upgrades: save.upgrades || {},
    discovered: save.discovered || { herring: true, sprat: true, mysid: true },
    seenBosses: save.seenBosses || {},
    bossesDefeated: save.bossesDefeated || {},
    unlockedFish: save.unlockedFish || { herring: true },
    unlockedPalettes: save.unlockedPalettes || { natural: true },
    eatenBySpecies: save.eatenBySpecies || {},
    achievements: save.achievements || {},
    tutorialSeen: Boolean(save.tutorialSeen),
    selectedFish: save.selectedFish || 'herring',
    selectedPalette: save.selectedPalette || 'natural',
    playerTag: sanitizeTag(save.playerTag) || null,
    cloudRev: nextRev,
    lastDeviceId: LOCAL_DEVICE_ID,
    updatedAt: Date.now()
  };
}

function detachSaveListener() {
  if (unsubSaveDoc) {
    try { unsubSaveDoc(); } catch (_) {}
    unsubSaveDoc = null;
  }
}

function attachLiveSaveListener(user) {
  detachSaveListener();
  if (!db || !user) return;
  const ref = doc(db, 'saves', user.uid);
  unsubSaveDoc = onSnapshot(ref, snap => {
    if (!snap.exists() || !getLocalSaveFn || !applyMergedSaveFn) return;
    if (syncInFlight) return;
    const remote = snap.data();
    if (!remote) return;
    const rRev = Number(remote.cloudRev) || 0;
    // Ignore echoes of our own write
    if (remote.lastDeviceId === LOCAL_DEVICE_ID && rRev <= lastKnownCloudRev) return;

    const local = getLocalSaveFn();
    const pendingDelta = readPendingPearlDelta();
    const merged = mergeSaveData(local, remote, true, pendingDelta);
    lastKnownCloudRev = Math.max(lastKnownCloudRev, rRev);
    merged.cloudRev = lastKnownCloudRev;
    applyMergedSaveFn(merged);

    // If this device also had unsynced local pearl changes while offline, push the merged result right back
    if (pendingDelta !== 0) {
      needsPushAfterSync = true;
      pushSaveNow(merged);
    } else {
      setStatus('synced');
    }
  }, err => {
    console.warn('[cloud] live save listener error:', err);
  });
}

async function syncOnSignIn(user) {
  if (!db || !user || !getLocalSaveFn) return;
  if (syncInFlight) return;
  syncInFlight = true;
  setStatus('syncing');
  try {
    const ref = doc(db, 'saves', user.uid);
    const snap = await getDoc(ref);
    const local = getLocalSaveFn();
    let prevLinkedUid = null;
    try { prevLinkedUid = localStorage.getItem(LINKED_UID_KEY); } catch (_) {}
    const sameUid = prevLinkedUid === user.uid;
    const pendingDelta = readPendingPearlDelta();

    const remote = snap.exists() ? snap.data() : null;
    const merged = mergeSaveData(local, remote, sameUid, pendingDelta);
    const nextRev = Math.max(Number(remote && remote.cloudRev) || 0, Number(local.cloudRev) || 0) + 1;
    merged.cloudRev = nextRev;
    lastKnownCloudRev = nextRev;

    try { localStorage.setItem(LINKED_UID_KEY, user.uid); } catch (_) {}
    writePendingPearlDelta(0);

    if (applyMergedSaveFn) applyMergedSaveFn(merged);
    await setDoc(ref, buildCleanSavePayload(merged, nextRev), { merge: true });
    initialSyncDone = true;
    attachLiveSaveListener(user);
    setStatus('synced');
  } catch (err) {
    console.warn('[cloud] initial sync failed:', err);
    setStatus('error', err && err.message ? err.message : 'sync_failed');
  } finally {
    syncInFlight = false;
    if (needsPushAfterSync && getLocalSaveFn) {
      needsPushAfterSync = false;
      pushSaveNow(getLocalSaveFn());
    }
  }
}

// Always pull-and-merge with latest remote before writing so stale tabs NEVER clobber another device!
async function pushSaveNow(save) {
  if (!db || !currentUser || !save) return;
  if (!initialSyncDone || syncInFlight) {
    needsPushAfterSync = true;
    return;
  }
  syncInFlight = true;
  try {
    setStatus('syncing');
    const ref = doc(db, 'saves', currentUser.uid);
    const snap = await getDoc(ref);
    const remote = snap.exists() ? snap.data() : null;
    const pendingDelta = readPendingPearlDelta();
    const merged = remote ? mergeSaveData(save, remote, true, pendingDelta) : { ...save };
    const nextRev = Math.max(Number(remote && remote.cloudRev) || 0, lastKnownCloudRev, Number(save.cloudRev) || 0) + 1;
    merged.cloudRev = nextRev;
    lastKnownCloudRev = nextRev;

    writePendingPearlDelta(0);
    if (applyMergedSaveFn) applyMergedSaveFn(merged);
    await setDoc(ref, buildCleanSavePayload(merged, nextRev), { merge: true });
    setStatus('synced');
  } catch (err) {
    console.warn('[cloud] save push failed:', err);
    setStatus('error', err && err.message ? err.message : 'save_failed');
  } finally {
    syncInFlight = false;
    if (needsPushAfterSync && getLocalSaveFn) {
      needsPushAfterSync = false;
      pushSaveNow(getLocalSaveFn());
    }
  }
}

function recordPearlDelta(delta) {
  if (!Number.isFinite(delta) || delta === 0) return;
  writePendingPearlDelta(readPendingPearlDelta() + delta);
}

function scheduleSave(save) {
  if (!db || !currentUser || !save) return;
  if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
  saveDebounceTimer = setTimeout(() => {
    saveDebounceTimer = null;
    pushSaveNow(getLocalSaveFn ? getLocalSaveFn() : save);
  }, 1500);
}

function flushSave(save) {
  if (!db || !currentUser || !save) return;
  if (saveDebounceTimer) {
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = null;
  }
  pushSaveNow(getLocalSaveFn ? getLocalSaveFn() : save);
}

async function getIdTokenSafe() {
  if (!currentUser) return null;
  try {
    return await currentUser.getIdToken();
  } catch (_) {
    return null;
  }
}

async function beginRunSession({ fishId, startSizeUpgrade }) {
  activeRunToken = null;
  if (!currentUser) return null;
  const idToken = await getIdTokenSafe();
  if (!idToken) return null;
  try {
    const res = await fetch('/api/run-start', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify({ fishId, startSizeUpgrade })
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data && typeof data.runToken === 'string') {
      activeRunToken = data.runToken;
      return activeRunToken;
    }
  } catch (_) {}
  return null;
}

async function finishRunSession(runSummary, promptTagFn) {
  if (!currentUser || !activeRunToken) return { ok: false, skipped: true };
  const tokenToUse = activeRunToken;
  activeRunToken = null;

  const local = getLocalSaveFn ? getLocalSaveFn() : {};
  let tag = sanitizeTag(local.playerTag);

  if (!tag && typeof promptTagFn === 'function') {
    const chosen = await promptTagFn({ isFirstTime: true, currentTag: '' });
    tag = sanitizeTag(chosen);
    if (tag && applyMergedSaveFn) {
      const updated = { ...(getLocalSaveFn ? getLocalSaveFn() : local), playerTag: tag, updatedAt: Date.now() };
      applyMergedSaveFn(updated);
      flushSave(updated);
    }
  }

  if (!tag) return { ok: false, skipped: true, reason: 'no_tag' };

  const idToken = await getIdTokenSafe();
  if (!idToken) return { ok: false, reason: 'no_auth' };

  try {
    const res = await fetch('/api/run-finish', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify({
        runToken: tokenToUse,
        tag,
        maxSize: runSummary.maxSize,
        fishEaten: runSummary.fishEaten,
        level: runSummary.level,
        stage: runSummary.stage,
        stagesCleared: runSummary.stagesCleared,
        loopCount: runSummary.loopCount || 0,
        victory: Boolean(runSummary.victory)
      })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      leaderboardCache.fetchedAt = 0;
      return { ok: true, isNewRecord: Boolean(data.isNewRecord), bestMass: data.bestMass, name: data.name };
    }
    return { ok: false, status: res.status, error: data.error || 'rejected', reason: data.reason || null };
  } catch (err) {
    return { ok: false, error: 'network_error' };
  }
}

async function updateLeaderboardTag(rawTag) {
  const tag = sanitizeTag(rawTag);
  if (!tag) return { ok: false, error: 'invalid_tag' };

  if (getLocalSaveFn && applyMergedSaveFn) {
    const updated = { ...getLocalSaveFn(), playerTag: tag, updatedAt: Date.now() };
    applyMergedSaveFn(updated);
    flushSave(updated);
  }

  if (!currentUser) return { ok: true, name: tag, localOnly: true };
  const idToken = await getIdTokenSafe();
  if (!idToken) return { ok: true, name: tag, localOnly: true };

  try {
    const res = await fetch('/api/set-tag', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`
      },
      body: JSON.stringify({ tag })
    });
    if (res.ok) {
      leaderboardCache.fetchedAt = 0;
      return { ok: true, name: tag };
    }
  } catch (_) {}
  return { ok: true, name: tag, localOnly: true };
}

async function fetchLeaderboard(force = false) {
  if (!db) return leaderboardCache;
  const now = Date.now();
  if (!force && leaderboardCache.fetchedAt > 0 && now - leaderboardCache.fetchedAt < 30000) {
    return leaderboardCache;
  }
  if (leaderboardCache.loading) return leaderboardCache;

  leaderboardCache = { ...leaderboardCache, loading: true, error: null };
  notify();
  try {
    const q = query(collection(db, 'leaderboard'), orderBy('bestMass', 'desc'), limit(10));
    const snap = await getDocs(q);
    const rows = [];
    snap.forEach(d => {
      const v = d.data() || {};
      rows.push({
        uid: d.id,
        name: sanitizeTag(v.name) || 'PLAYER',
        bestMass: Math.round((Number(v.bestMass) || 0) * 10) / 10,
        fishEaten: Number(v.fishEaten) || 0,
        level: Number(v.level) || 1,
        stage: Number(v.stage) || 1,
        fishId: v.fishId || 'herring',
        victories: Number(v.victories) || 0
      });
    });
    leaderboardCache = { rows, fetchedAt: Date.now(), loading: false, error: null };
  } catch (err) {
    console.warn('[cloud] leaderboard fetch failed:', err);
    leaderboardCache = { ...leaderboardCache, loading: false, error: 'fetch_failed' };
  }
  notify();
  return leaderboardCache;
}

async function signIn() {
  if (!auth || !googleProvider) return { ok: false, error: 'not_ready' };
  try {
    setStatus('syncing');
    await signInWithPopup(auth, googleProvider);
    return { ok: true };
  } catch (err) {
    const code = err && err.code ? err.code : '';
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      try {
        await signInWithRedirect(auth, googleProvider);
        return { ok: true, redirect: true };
      } catch (rErr) {
        setStatus('error', rErr && rErr.code ? rErr.code : 'signin_failed');
        return { ok: false, error: 'signin_failed' };
      }
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      setStatus(currentUser ? 'synced' : 'signed_out');
      return { ok: false, cancelled: true };
    }
    setStatus('error', code || 'signin_failed');
    return { ok: false, error: code || 'signin_failed' };
  }
}

async function signOut() {
  if (!auth) return;
  detachSaveListener();
  activeRunToken = null;
  initialSyncDone = false;
  needsPushAfterSync = false;
  if (saveDebounceTimer) {
    clearTimeout(saveDebounceTimer);
    saveDebounceTimer = null;
  }
  try {
    await fbSignOut(auth);
  } catch (_) {}
  currentUser = null;
  setStatus('signed_out');
}

function initFirebase() {
  try {
    app = initializeApp(FIREBASE_CONFIG);
    auth = getAuth(app);
    db = getFirestore(app);
    googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    onAuthStateChanged(auth, user => {
      currentUser = user || null;
      if (user) {
        initialSyncDone = false;
        if (getLocalSaveFn) syncOnSignIn(user);
      } else {
        detachSaveListener();
        activeRunToken = null;
        initialSyncDone = false;
        setStatus('signed_out');
      }
    });

    // Re-sync whenever a mobile/desktop tab wakes back up from background
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && currentUser && getLocalSaveFn && !syncInFlight) {
          syncOnSignIn(currentUser);
        }
      });
    }
  } catch (err) {
    console.warn('[cloud] Firebase init failed (offline mode):', err);
    setStatus('error', 'init_failed');
  }
}

initFirebase();

window.__fishCloud = {
  bindSaveHooks(getLocalSave, applyMergedSave) {
    getLocalSaveFn = getLocalSave;
    applyMergedSaveFn = applyMergedSave;
    if (currentUser && !initialSyncDone) {
      syncOnSignIn(currentUser);
    }
  },
  isSignedIn: () => Boolean(currentUser),
  getUid: () => (currentUser ? currentUser.uid : null),
  getStatus: () => status,
  getLastError: () => lastError,
  signIn,
  signOut,
  recordPearlDelta,
  scheduleSave,
  flushSave,
  beginRunSession,
  finishRunSession,
  getRunTokenForPause: () => activeRunToken,
  restoreRunTokenFromPause: tok => { activeRunToken = typeof tok === 'string' ? tok : null; },
  updateLeaderboardTag,
  fetchLeaderboard,
  getLeaderboardCache: () => leaderboardCache,
  onChange(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }
};

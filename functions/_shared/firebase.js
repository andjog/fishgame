// Shared WebCrypto Firebase Auth verifier + Firestore REST client + HMAC Run Token helpers
// Zero external dependencies — runs natively on Cloudflare Pages Functions.

export const FIREBASE_PROJECT_ID = 'fishgame-a56d6';

const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FIRESTORE_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents`;

const VALID_FISH_IDS = new Set([
  'herring', 'perch', 'flounder', 'mackerel', 'pike',
  'wolffish', 'salmon', 'dogfish', 'tuna', 'blueshark'
]);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

let jwksCache = { keys: null, expiresAt: 0 };
let oauthCache = { token: null, expiresAt: 0 };

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export function sanitizeTag(raw) {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,12}$/.test(cleaned)) return null;
  return cleaned;
}

export function isValidFishId(fishId) {
  return typeof fishId === 'string' && VALID_FISH_IDS.has(fishId);
}

function base64UrlEncodeBytes(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlEncodeString(str) {
  return base64UrlEncodeBytes(textEncoder.encode(str));
}

function base64UrlDecodeBytes(b64u) {
  const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64u.length % 4)) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function base64UrlDecodeJson(b64u) {
  return JSON.parse(textDecoder.decode(base64UrlDecodeBytes(b64u)));
}

function pemToArrayBuffer(pem) {
  const clean = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function getGoogleJwks() {
  const now = Date.now();
  if (jwksCache.keys && now < jwksCache.expiresAt) return jwksCache.keys;

  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error(`Failed to fetch Firebase JWKS (${res.status})`);
  const data = await res.json();
  const cc = res.headers.get('cache-control') || '';
  const m = cc.match(/max-age=(\d+)/i);
  const ttlMs = m ? Math.max(60, parseInt(m[1], 10)) * 1000 : 3600 * 1000;
  jwksCache = { keys: data.keys || [], expiresAt: now + ttlMs };
  return jwksCache.keys;
}

export async function verifyFirebaseIdToken(request) {
  const auth = request.headers.get('authorization') || '';
  const match = auth.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;

  const token = match[1].trim();
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  let header, payload;
  try {
    header = base64UrlDecodeJson(parts[0]);
    payload = base64UrlDecodeJson(parts[1]);
  } catch (_) {
    return null;
  }

  if (header.alg !== 'RS256' || !header.kid) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.aud !== FIREBASE_PROJECT_ID) return null;
  if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) return null;
  if (typeof payload.sub !== 'string' || !payload.sub || payload.sub.length > 128) return null;
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) return null;
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) return null;

  let keys = await getGoogleJwks();
  let jwk = keys.find(k => k.kid === header.kid);
  if (!jwk) {
    // Force refresh once in case Google rotated keys
    jwksCache.expiresAt = 0;
    keys = await getGoogleJwks();
    jwk = keys.find(k => k.kid === header.kid);
    if (!jwk) return null;
  }

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    cryptoKey,
    base64UrlDecodeBytes(parts[2]),
    textEncoder.encode(`${parts[0]}.${parts[1]}`)
  );
  if (!valid) return null;

  return { uid: payload.sub, email: payload.email || null };
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

export async function signRunToken(payload, secret) {
  const encoded = base64UrlEncodeString(JSON.stringify(payload));
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, textEncoder.encode(encoded));
  return `${encoded}.${base64UrlEncodeBytes(new Uint8Array(sig))}`;
}

export async function verifyRunToken(token, secret) {
  if (typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const key = await importHmacKey(secret);
  const expectedBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(encoded));
  const expectedSig = base64UrlEncodeBytes(new Uint8Array(expectedBuf));
  if (!constantTimeEqual(sig, expectedSig)) return null;

  try {
    return base64UrlDecodeJson(encoded);
  } catch (_) {
    return null;
  }
}

export async function getFirestoreAccessToken(env) {
  const now = Date.now();
  if (oauthCache.token && now < oauthCache.expiresAt) return oauthCache.token;

  if (!env.FIREBASE_SERVICE_ACCOUNT) {
    throw new Error('Missing FIREBASE_SERVICE_ACCOUNT environment variable');
  }
  const sa = typeof env.FIREBASE_SERVICE_ACCOUNT === 'string'
    ? JSON.parse(env.FIREBASE_SERVICE_ACCOUNT)
    : env.FIREBASE_SERVICE_ACCOUNT;

  const iat = Math.floor(now / 1000);
  const exp = iat + 3600;
  const headerB64 = base64UrlEncodeString(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimB64 = base64UrlEncodeString(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/datastore',
    aud: OAUTH_TOKEN_URL,
    iat,
    exp
  }));

  const signingInput = `${headerB64}.${claimB64}`;
  const privateKey = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(sa.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, textEncoder.encode(signingInput));
  const assertion = `${signingInput}.${base64UrlEncodeBytes(new Uint8Array(sigBuf))}`;

  const tokenRes = await fetch(OAUTH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${encodeURIComponent(assertion)}`
  });
  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`OAuth token exchange failed (${tokenRes.status}): ${errText.slice(0, 160)}`);
  }
  const tokenData = await tokenRes.json();
  oauthCache = {
    token: tokenData.access_token,
    expiresAt: now + Math.max(60, (tokenData.expires_in || 3600) - 90) * 1000
  };
  return oauthCache.token;
}

export function toFirestoreValue(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') {
    if (Number.isInteger(v)) return { integerValue: String(v) };
    return { doubleValue: v };
  }
  if (typeof v === 'string') return { stringValue: v };
  return { stringValue: String(v) };
}

export function toFirestoreFields(obj) {
  const fields = {};
  for (const [k, v] of Object.entries(obj)) {
    fields[k] = toFirestoreValue(v);
  }
  return fields;
}

export function fromFirestoreFields(fields) {
  const out = {};
  if (!fields || typeof fields !== 'object') return out;
  for (const [k, val] of Object.entries(fields)) {
    if (!val || typeof val !== 'object') continue;
    if ('stringValue' in val) out[k] = val.stringValue;
    else if ('integerValue' in val) out[k] = parseInt(val.integerValue, 10);
    else if ('doubleValue' in val) out[k] = Number(val.doubleValue);
    else if ('booleanValue' in val) out[k] = Boolean(val.booleanValue);
    else if ('nullValue' in val) out[k] = null;
  }
  return out;
}

export async function firestoreGetDoc(docPath, accessToken) {
  const res = await fetch(`${FIRESTORE_BASE}/${docPath}`, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore GET ${docPath} failed (${res.status})`);
  const doc = await res.json();
  return fromFirestoreFields(doc.fields);
}

// Atomic one-time create (returns false if document already exists)
export async function firestoreCreateDocIfAbsent(collection, docId, data, accessToken) {
  const url = `${FIRESTORE_BASE}/${collection}?documentId=${encodeURIComponent(docId)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ fields: toFirestoreFields(data) })
  });
  if (res.status === 409) return false;
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firestore CREATE ${collection}/${docId} failed (${res.status}): ${txt.slice(0, 140)}`);
  }
  return true;
}

export async function firestorePatchDoc(docPath, data, accessToken) {
  const keys = Object.keys(data);
  const maskParams = keys.map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
  const url = `${FIRESTORE_BASE}/${docPath}?${maskParams}`;
  const res = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ fields: toFirestoreFields(data) })
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firestore PATCH ${docPath} failed (${res.status}): ${txt.slice(0, 140)}`);
  }
  return res.json();
}

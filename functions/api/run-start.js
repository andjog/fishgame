// POST /api/run-start
// Issues an HMAC-signed run session token tied to the authenticated Firebase user & start timestamp.

import {
  jsonResponse,
  verifyFirebaseIdToken,
  signRunToken,
  isValidFishId
} from '../_shared/firebase.js';

export async function onRequestPost({ request, env }) {
  if (!env.RUN_TOKEN_SECRET || !env.FIREBASE_SERVICE_ACCOUNT) {
    return jsonResponse({ error: 'server_not_configured' }, 503);
  }

  const user = await verifyFirebaseIdToken(request);
  if (!user) return jsonResponse({ error: 'unauthorized' }, 401);

  let body = {};
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }

  const fishId = isValidFishId(body.fishId) ? body.fishId : 'herring';
  const startSizeUpgrade = Number.isInteger(body.startSizeUpgrade)
    ? Math.max(0, Math.min(5, body.startSizeUpgrade))
    : 0;

  const startedAt = Date.now();
  const runId = crypto.randomUUID();

  const runToken = await signRunToken(
    {
      uid: user.uid,
      runId,
      startedAt,
      fishId,
      startSizeUpgrade
    },
    env.RUN_TOKEN_SECRET
  );

  return jsonResponse({ runToken, startedAt });
}

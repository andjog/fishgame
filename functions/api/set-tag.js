// POST /api/set-tag
// Lets a signed-in player rename their verified leaderboard arcade tag anytime.

import {
  jsonResponse,
  verifyFirebaseIdToken,
  sanitizeTag,
  getFirestoreAccessToken,
  firestoreGetDoc,
  firestorePatchDoc
} from '../_shared/firebase.js';

export async function onRequestPost({ request, env }) {
  if (!env.FIREBASE_SERVICE_ACCOUNT) {
    return jsonResponse({ error: 'server_not_configured' }, 503);
  }

  const user = await verifyFirebaseIdToken(request);
  if (!user) return jsonResponse({ error: 'unauthorized' }, 401);

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'invalid_json' }, 400);
  }

  const tag = sanitizeTag(body.tag);
  if (!tag) return jsonResponse({ error: 'invalid_tag' }, 400);

  try {
    const accessToken = await getFirestoreAccessToken(env);
    const existing = await firestoreGetDoc(`leaderboard/${user.uid}`, accessToken);
    if (existing) {
      await firestorePatchDoc(`leaderboard/${user.uid}`, { name: tag, updatedAt: Date.now() }, accessToken);
    }
    return jsonResponse({ ok: true, name: tag, updatedLeaderboard: Boolean(existing) });
  } catch (err) {
    return jsonResponse({ error: 'server_error', detail: String(err && err.message || err).slice(0, 120) }, 500);
  }
}

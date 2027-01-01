// POST /api/run-finish
// Verifies Firebase Auth, HMAC run token, one-time replay guard, wall-clock duration, and physics plausibility
// before writing a verified record to Firestore leaderboard/{uid}.

import {
  jsonResponse,
  verifyFirebaseIdToken,
  verifyRunToken,
  sanitizeTag,
  isValidFishId,
  getFirestoreAccessToken,
  firestoreGetDoc,
  firestoreCreateDocIfAbsent,
  firestorePatchDoc
} from '../_shared/firebase.js';

export function validateRunPlausibility(runMeta, submission, nowMs) {
  const elapsedSec = (nowMs - runMeta.startedAt) / 1000;
  if (!Number.isFinite(elapsedSec) || elapsedSec < 4 || elapsedSec > 604800) {
    return { ok: false, reason: 'invalid_duration' };
  }

  const maxSize = Number(submission.maxSize);
  const fishEaten = Number(submission.fishEaten);
  const level = Number(submission.level);
  const stage = Number(submission.stage);
  const stagesCleared = Number(submission.stagesCleared);
  const loopCount = Number(submission.loopCount || 0);
  const victory = Boolean(submission.victory);

  if (!Number.isFinite(maxSize) || maxSize < 10 || maxSize > 160) {
    return { ok: false, reason: 'invalid_size' };
  }
  if (!Number.isInteger(fishEaten) || fishEaten < 0 || fishEaten > 20000) {
    return { ok: false, reason: 'invalid_eats' };
  }
  if (!Number.isInteger(level) || level < 1 || level > 3) {
    return { ok: false, reason: 'invalid_level' };
  }
  if (!Number.isInteger(stage) || stage < 1 || stage > 5) {
    return { ok: false, reason: 'invalid_stage' };
  }
  if (!Number.isInteger(stagesCleared) || stagesCleared < 0 || stagesCleared > 80) {
    return { ok: false, reason: 'invalid_stages_cleared' };
  }
  if (!Number.isInteger(loopCount) || loopCount < 0 || loopCount > 15) {
    return { ok: false, reason: 'invalid_loop' };
  }

  // Sustained eating rate ceiling (~4.5 fish/sec max over a run, with generous cushion for short bursts)
  const maxAllowedEats = Math.max(25, Math.ceil(elapsedSec * 4.5));
  if (fishEaten > maxAllowedEats) {
    return { ok: false, reason: 'eat_rate_exceeded' };
  }

  // Minimum time to clear stages (at least ~7s per cleared stage on average)
  if (stagesCleared > 0 && elapsedSec < stagesCleared * 7) {
    return { ok: false, reason: 'stage_pace_impossible' };
  }

  // Growth requires eating fish; starting size is 12 * (1 + 0.07 * upgrade) <= 16.2 cm
  const baseStart = 12 * (1 + (runMeta.startSizeUpgrade || 0) * 0.07);
  const maxPlausibleSize = baseStart + 6 + fishEaten * 3.8 + stagesCleared * 8;
  if (maxSize > maxPlausibleSize) {
    return { ok: false, reason: 'size_eats_mismatch' };
  }

  // Victory requires clearing all 3 levels (at least 14 stages)
  if (victory && (level < 3 || stagesCleared < 14)) {
    return { ok: false, reason: 'invalid_victory' };
  }

  return {
    ok: true,
    elapsedSec: Math.round(elapsedSec),
    bestMass: Math.round(maxSize * 10) / 10,
    fishEaten,
    level,
    stage,
    stagesCleared,
    loopCount,
    victory
  };
}

export async function onRequestPost({ request, env }) {
  if (!env.RUN_TOKEN_SECRET || !env.FIREBASE_SERVICE_ACCOUNT) {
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

  const runMeta = await verifyRunToken(body.runToken, env.RUN_TOKEN_SECRET);
  if (!runMeta || runMeta.uid !== user.uid || !runMeta.runId) {
    return jsonResponse({ error: 'invalid_run_token' }, 403);
  }

  const nowMs = Date.now();
  const check = validateRunPlausibility(runMeta, body, nowMs);
  if (!check.ok) {
    return jsonResponse({ error: 'rejected', reason: check.reason }, 422);
  }

  const fishId = isValidFishId(runMeta.fishId) ? runMeta.fishId : 'herring';

  try {
    const accessToken = await getFirestoreAccessToken(env);

    // One-time replay protection: each runId can be claimed at most once
    const claimed = await firestoreCreateDocIfAbsent(
      'usedRuns',
      runMeta.runId,
      {
        uid: user.uid,
        bestMass: check.bestMass,
        elapsedSec: check.elapsedSec,
        createdAt: nowMs
      },
      accessToken
    );
    if (!claimed) {
      return jsonResponse({ error: 'run_already_submitted' }, 409);
    }

    const existing = await firestoreGetDoc(`leaderboard/${user.uid}`, accessToken);
    const prevBest = existing && typeof existing.bestMass === 'number' ? existing.bestMass : 0;
    const prevWins = existing && typeof existing.victories === 'number' ? existing.victories : 0;
    const newWins = prevWins + (check.victory ? 1 : 0);

    const isNewRecord = check.bestMass > prevBest;
    const nextDoc = isNewRecord
      ? {
          name: tag,
          bestMass: check.bestMass,
          fishEaten: check.fishEaten,
          level: check.level,
          stage: check.stage,
          fishId,
          victories: newWins,
          updatedAt: nowMs
        }
      : {
          name: tag,
          bestMass: prevBest,
          victories: newWins,
          updatedAt: nowMs
        };

    await firestorePatchDoc(`leaderboard/${user.uid}`, nextDoc, accessToken);

    return jsonResponse({
      ok: true,
      accepted: true,
      isNewRecord,
      bestMass: Math.max(prevBest, check.bestMass),
      name: tag
    });
  } catch (err) {
    return jsonResponse({ error: 'server_error', detail: String(err && err.message || err).slice(0, 120) }, 500);
  }
}

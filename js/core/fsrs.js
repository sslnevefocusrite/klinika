/**
 * FSRS-4.5 Spaced Repetition Engine, Kinnu Interleaved Learn->Test Session Builder & Memory Prediction
 */

const DAY_MS = 86400000;

const W = [
  0.4072, 1.1829, 3.1262, 15.4722,
  7.2102, 0.5316, 1.0651, 0.0234,
  1.616, 0.1544, 1.0824, 1.9813,
  0.0953, 0.2975, 2.2042, 0.2407,
  2.9466, 0.5034, 0.6567
];

export const DESIRED_RETENTION = 0.9;

export function createInitialCardState(cardId) {
  return {
    id: cardId,
    state: 'new',
    stability: 0,
    difficulty: 5,
    reps: 0,
    lapses: 0,
    lastReview: null,
    due: null,
    ignored: false
  };
}

export function getRetrievability(cardState, now = Date.now()) {
  if (!cardState || cardState.state === 'new' || !cardState.lastReview || cardState.stability <= 0) {
    return 0;
  }
  const elapsedDays = Math.max(0, (now - cardState.lastReview) / DAY_MS);
  const factor = 19 / 81;
  return Math.pow(1 + factor * (elapsedDays / cardState.stability), -0.5);
}

export function reviewCard(prevState, rating, now = Date.now()) {
  const s = prevState ? { ...prevState } : createInitialCardState('unknown');
  const g = Math.max(1, Math.min(4, rating));

  if (s.state === 'new' || s.reps === 0) {
    const initS = Math.max(0.2, W[g - 1]);
    const initD = clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
    s.stability = initS;
    s.difficulty = initD;
    s.reps = 1;
    s.lapses = g === 1 ? 1 : 0;
    s.state = g === 1 ? 'learning' : 'review';
    s.lastReview = now;
    const intervalDays = g === 1 ? 0.01 : nextInterval(initS);
    s.due = now + intervalDays * DAY_MS;
    return s;
  }

  const R = getRetrievability(s, now);
  const nextD = clamp(
    W[7] * (W[4] - Math.exp(W[5] * 2) + 1) + (1 - W[7]) * (s.difficulty - W[6] * (g - 3)),
    1,
    10
  );

  let nextS;
  if (g === 1) {
    s.lapses += 1;
    s.state = 'relearning';
    nextS = Math.max(
      0.25,
      W[11] *
        Math.pow(nextD, -W[12]) *
        (Math.pow(s.stability + 1, W[13]) - 1) *
        Math.exp(W[14] * (1 - R))
    );
    s.stability = Math.min(s.stability, nextS);
    s.due = now + 0.02 * DAY_MS;
  } else {
    const hardPenalty = g === 2 ? W[15] : 1;
    const easyBonus = g === 4 ? W[16] : 1;
    const growth =
      Math.exp(W[8]) *
      (11 - nextD) *
      Math.pow(s.stability, -W[9]) *
      (Math.exp(W[10] * (1 - R)) - 1) *
      hardPenalty *
      easyBonus;
    nextS = Math.max(s.stability + 0.5, s.stability * (1 + growth));
    s.stability = Math.min(3650, nextS);
    s.state = 'review';
    const intervalDays = nextInterval(s.stability);
    s.due = now + intervalDays * DAY_MS;
  }

  s.difficulty = nextD;
  s.reps += 1;
  s.lastReview = now;
  return s;
}

export function formatNextReviewLabel(cardState, now = Date.now()) {
  if (!cardState || !cardState.due) return 'heute';
  const diffDays = (cardState.due - now) / DAY_MS;
  if (diffDays < 0.5) return 'in dieser Session';
  if (diffDays < 1.5) return 'morgen (1 Tag)';
  if (diffDays < 28) return `in ${Math.round(diffDays)} Tagen`;
  if (diffDays < 330) return `in ${Math.max(1, Math.round(diffDays / 30))} Monaten`;
  return `in ${(diffDays / 365).toFixed(1).replace('.', ',')} Jahren`;
}

function nextInterval(stability) {
  const raw = (stability / (19 / 81)) * (Math.pow(DESIRED_RETENTION, -2) - 1);
  return Math.max(1, Math.round(raw));
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function getCardMemoryStatus(cardState, now = Date.now()) {
  if (!cardState || cardState.state === 'new' || cardState.reps === 0) return 'unseen';
  if (cardState.ignored) return 'ignored';
  const r = getRetrievability(cardState, now);
  if (cardState.state === 'relearning' || cardState.state === 'learning') return 'risk';
  if ((cardState.due && cardState.due <= now) || r < 0.78) return 'risk';
  return 'safe';
}

export function getPathwayMemoryPrediction(cardIds, progressMap, now = Date.now()) {
  const seen = cardIds
    .map((id) => progressMap[id])
    .filter((st) => st && !st.ignored && st.reps > 0);

  if (!seen.length) {
    return { percent: 0, label: 'Noch nicht gestartet', stabilityDays: 0, atRiskCount: 0, safeCount: 0 };
  }

  let atRiskCount = 0;
  let safeCount = 0;
  let sumEffectiveDays = 0;

  for (const st of seen) {
    const status = getCardMemoryStatus(st, now);
    const r = getRetrievability(st, now);
    if (status === 'risk') atRiskCount++;
    else safeCount++;
    sumEffectiveDays += st.stability * Math.pow(r, 1.5);
  }

  const avgDays = sumEffectiveDays / seen.length;
  let percent = 4;
  if (atRiskCount > seen.length * 0.5 && avgDays < 7) {
    percent = clamp(Math.round((avgDays / 7) * 14), 3, 14);
  } else if (avgDays <= 14) {
    percent = 4 + (avgDays / 14) * 16;
  } else if (avgDays <= 30) {
    percent = 20 + ((avgDays - 14) / 16) * 20;
  } else if (avgDays <= 180) {
    percent = 40 + ((avgDays - 30) / 150) * 20;
  } else if (avgDays <= 365) {
    percent = 60 + ((avgDays - 180) / 185) * 20;
  } else {
    percent = 80 + Math.min(20, ((avgDays - 365) / 1460) * 20);
  }

  let label = 'Risiko';
  if (avgDays >= 1460) label = '5J+';
  else if (avgDays >= 300) label = '1J+';
  else if (avgDays >= 120) label = '6M';
  else if (avgDays >= 25) label = '1M';
  else if (avgDays >= 10) label = '2W';

  return {
    percent: Math.round(clamp(percent, 3, 100)),
    label,
    stabilityDays: Math.round(avgDays),
    atRiskCount,
    safeCount
  };
}

export function getSubtopicMasteryDots(cardIds, progressMap, now = Date.now()) {
  if (!cardIds.length) return 0;
  let score = 0;
  for (const id of cardIds) {
    const st = progressMap[id];
    if (!st || st.reps === 0) continue;
    const status = getCardMemoryStatus(st, now);
    if (status === 'risk') score += 0.45;
    else if (st.stability >= 30) score += 1.0;
    else if (st.stability >= 7) score += 0.85;
    else score += 0.65;
  }
  return Math.min(5, Math.round((score / cardIds.length) * 5));
}

/**
 * AUTHENTIC KINNU INTERLEAVED SESSION BUILDER:
 * Produces steps of { kind: 'read', pathwayId, tileId, sectionId } interleaved with
 * { kind: 'card', card, mode: 'new'|'shield', isBonusReview?: bool }
 * Rule: NEVER ask an unseen card without placing its reading section right before it!
 */
export function buildKinnuSession({
  pathways,
  allCards,
  progressMap,
  learnedSectionsSet,
  ignoredTilesSet,
  onlyPathwayId = null,
  onlyTileId = null,
  onlyReviews = false,
  maxNewSections = 3,
  maxReviewCards = 10,
  now = Date.now()
}) {
  const pwMap = new Map(pathways.map((p) => [p.id, p]));
  const activeCards = allCards.filter((c) => {
    if (ignoredTilesSet.has(c.tileId)) return false;
    const st = progressMap[c.id];
    if (st && st.ignored) return false;
    return true;
  });

  // Helper: has user already learned context for this card?
  const isCardUnlocked = (c) => {
    const st = progressMap[c.id];
    if (st && st.reps > 0) return true;
    if (c.sectionId && learnedSectionsSet.has(c.sectionId)) return true;
    return false;
  };

  // Collect due review shields from ALREADY LEARNED content
  const dueReviews = [];
  const safeReviews = [];
  for (const c of activeCards) {
    if (onlyPathwayId && c.pathwayId !== onlyPathwayId) continue;
    if (onlyTileId && c.tileId !== onlyTileId) continue;
    if (!isCardUnlocked(c)) continue;
    const st = progressMap[c.id];
    const status = getCardMemoryStatus(st, now);
    if (status === 'risk') {
      dueReviews.push({ kind: 'card', card: c, mode: 'shield', priority: 1 - getRetrievability(st, now) });
    } else if (status === 'safe') {
      safeReviews.push({ kind: 'card', card: c, mode: 'shield', priority: 1 - getRetrievability(st, now) });
    }
  }
  dueReviews.sort((a, b) => b.priority - a.priority);
  safeReviews.sort((a, b) => b.priority - a.priority);

  // Pure Review / Strengthen Mode
  if (onlyReviews) {
    const rev = dueReviews.slice(0, maxReviewCards);
    if (rev.length < 6) {
      rev.push(...safeReviews.slice(0, maxReviewCards - rev.length));
    }
    if (rev.length > 0) return interleaveCardsByPathway(rev);
    // Fallback if user hasn't learned anything yet: teach first unread sections!
  }

  // Build Learn -> Test sequence for target pathway / tile (or Smart Session default)
  let targetPathways = [];
  if (onlyPathwayId) {
    const pw = pwMap.get(onlyPathwayId);
    if (pw) targetPathways = [pw];
  } else {
    // Smart Session prioritizes started pathways, then pilot pathways
    targetPathways = pathways
      .slice()
      .sort((a, b) => {
        const aStarted = activeCards.some((c) => c.pathwayId === a.id && progressMap[c.id]?.reps > 0) ? 1 : 0;
        const bStarted = activeCards.some((c) => c.pathwayId === b.id && progressMap[c.id]?.reps > 0) ? 1 : 0;
        return bStarted - aStarted || (b.isPilot ? 1 : 0) - (a.isPilot ? 1 : 0);
      });
  }

  const mainSteps = [];
  let sectionsAdded = 0;

  // If Smart Session already has plenty of due reviews (>= 6), lead with reviews + 1 fresh mini-lesson!
  const effectiveMaxSections = !onlyPathwayId && !onlyTileId && dueReviews.length >= 6 ? 1 : maxNewSections;

  for (const pw of targetPathways) {
    if (sectionsAdded >= effectiveMaxSections) break;
    const tiles = onlyTileId ? pw.tiles.filter((t) => t.id === onlyTileId) : pw.tiles;

    for (const tile of tiles) {
      if (ignoredTilesSet.has(tile.id)) continue;
      if (sectionsAdded >= effectiveMaxSections) break;

      const tileCards = activeCards.filter((c) => c.tileId === tile.id);
      const sections = tile.lesson?.sections || [];

      for (const sec of sections) {
        if (sectionsAdded >= effectiveMaxSections) break;
        const secCards = tileCards.filter((c) => c.sectionId === sec.id || (!c.sectionId && sections[0]?.id === sec.id));
        const unseenInSec = secCards.filter((c) => !progressMap[c.id] || progressMap[c.id].reps === 0);
        const secUnread = !learnedSectionsSet.has(sec.id);

        if (secUnread || unseenInSec.length > 0) {
          // ALWAYS put reading card BEFORE its unseen questions!
          mainSteps.push({
            kind: 'read',
            pathwayId: pw.id,
            tileId: tile.id,
            sectionId: sec.id
          });

          const qList = unseenInSec.length > 0 ? unseenInSec : secCards.slice(0, 3);
          for (const card of qList.slice(0, 4)) {
            mainSteps.push({
              kind: 'card',
              card,
              mode: progressMap[card.id]?.reps > 0 ? 'shield' : 'new'
            });
          }
          sectionsAdded++;
        }
      }
    }
  }

  // Append bonus due review shields from previously learned topics (shown in separate right pip pill like Kinnu!)
  const usedCardIds = new Set(mainSteps.filter((s) => s.kind === 'card').map((s) => s.card.id));
  const globalDue = activeCards
    .filter((c) => !usedCardIds.has(c.id) && isCardUnlocked(c) && getCardMemoryStatus(progressMap[c.id], now) === 'risk')
    .sort((a, b) => getRetrievability(progressMap[a.id], now) - getRetrievability(progressMap[b.id], now));

  const bonusCap = mainSteps.length === 0 ? maxReviewCards : (!onlyPathwayId && dueReviews.length >= 6 ? 6 : 2);
  const bonusSteps = globalDue.slice(0, bonusCap).map((card) => ({
    kind: 'card',
    card,
    mode: 'shield',
    isBonusReview: mainSteps.length > 0
  }));

  if (mainSteps.length === 0 && bonusSteps.length === 0) {
    // Everything in this tile/pathway already learned & safe -> allow targeted refresh!
    const fallback = (dueReviews.length ? dueReviews : safeReviews).slice(0, 8);
    if (fallback.length) return fallback;
    // Or replay the first tile read->test
    const firstPw = targetPathways[0];
    const firstTile = onlyTileId ? firstPw?.tiles.find((t) => t.id === onlyTileId) : firstPw?.tiles[0];
    if (firstPw && firstTile) {
      const replay = [];
      for (const sec of firstTile.lesson?.sections || []) {
        replay.push({ kind: 'read', pathwayId: firstPw.id, tileId: firstTile.id, sectionId: sec.id });
        const sc = activeCards.filter((c) => c.tileId === firstTile.id && (c.sectionId === sec.id || !c.sectionId));
        for (const c of sc.slice(0, 3)) replay.push({ kind: 'card', card: c, mode: 'shield' });
      }
      return replay;
    }
  }

  // For Smart Session with lots of due reviews, put due shields first then the 1 fresh read->test unit
  if (!onlyPathwayId && !onlyTileId && bonusSteps.length >= 4) {
    return [...interleaveCardsByPathway(bonusSteps.map((s) => ({ ...s, isBonusReview: false }))), ...mainSteps];
  }

  return [...mainSteps, ...bonusSteps];
}

function interleaveCardsByPathway(items) {
  if (items.length <= 2) return items;
  const buckets = new Map();
  for (const it of items) {
    const key = it.card.pathwayId;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(it);
  }
  const result = [];
  let added = true;
  while (added) {
    added = false;
    for (const arr of buckets.values()) {
      if (arr.length > 0) {
        result.push(arr.shift());
        added = true;
      }
    }
  }
  return result;
}

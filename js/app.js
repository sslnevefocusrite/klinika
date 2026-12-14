/**
 * KLINIKA. v2.0 Main Application Controller
 * Wires authentic Kinnu ● Read -> 🛡 Test flow, FSRS-4.5, Matching, Image Hotspots,
 * Boss Cases, Austrian Drug Chips, Knowledge Bank Reference Library, Map Status Badges & Mobile Studio.
 */

import { CONTINENTS } from './data/continents.js';
import { MODULE_ACS } from './data/module_acs.js';
import { MODULE_DYSPNOE } from './data/module_dyspnoe.js';
import { MODULE_ELEKTROLYTE } from './data/module_elektrolyte.js';
import { MODULE_ANTIBIOTIKA } from './data/module_antibiotika.js';
import { MODULE_ALLGEMEINMED } from './data/module_allgemeinmed.js';
import { STUB_MODULES } from './data/module_stubs.js';

import { buildKinnuSession, getCardMemoryStatus } from './core/fsrs.js';
import { loadAppState, saveAppState, recordStudyActivity, getTodayKey } from './core/storage.js';
import { setSoundEnabled, setHapticsEnabled } from './core/sound.js';

import { HexMapView } from './views/mapView.js';
import { renderPathwayDrawer } from './views/pathwayDrawer.js';
import { renderLessonReader } from './views/lessonReader.js';
import { SessionController } from './views/sessionView.js';
import { renderKnowledgeBank } from './views/knowledgeBankView.js';
import { renderChallengeSplash } from './views/challengeView.js';
import { renderStudioView } from './views/studioView.js';

const BUILTIN_MODULES = [
  MODULE_ACS,
  MODULE_DYSPNOE,
  MODULE_ELEKTROLYTE,
  MODULE_ANTIBIOTIKA,
  MODULE_ALLGEMEINMED,
  ...STUB_MODULES
];

let appState = null;
let mapView = null;
let currentPhase = 'all';
let activePathwayId = null;

let allPathways = [];
let allCards = [];
let pathwaysMap = new Map();

async function init() {
  appState = await loadAppState();
  applyProfilePreferences();
  rebuildCurriculum();

  mapView = new HexMapView({
    svgEl: document.getElementById('hex-map-svg'),
    labelsEl: document.getElementById('map-labels-layer'),
    viewportEl: document.getElementById('map-viewport'),
    onSelectPathway: (pathwayId) => openPathway(pathwayId)
  });

  mapView.setData({
    continents: CONTINENTS,
    pathways: allPathways,
    tileCompletion: computeTileCompletionMap(),
    pathwayStatus: computePathwayStatusMap(),
    phaseFilter: currentPhase
  });

  requestAnimationFrame(() => mapView.fitAll(false));

  bindGlobalHUD();
  updateDueBadge();
  registerServiceWorker();
}

function applyProfilePreferences() {
  setSoundEnabled(appState.profile.soundEnabled);
  setHapticsEnabled(appState.profile.hapticsEnabled !== false);
  document.documentElement.style.setProperty('--lesson-font-scale', String(appState.profile.lessonFontScale || 1));
  document.documentElement.classList.toggle('font-scale-all', Boolean(appState.profile.fontEverywhere));
}

function rebuildCurriculum() {
  const occupiedHexes = new Set();
  allPathways = [];
  allCards = [];

  for (const mod of BUILTIN_MODULES) {
    const pw = structuredClone(mod.pathway);
    applyLessonOverridesToPathway(pw);
    for (const h of pw.hexes) occupiedHexes.add(`${h.q},${h.r}`);
    allPathways.push(pw);
    for (const c of mod.cards) {
      allCards.push(applyCardOverride(structuredClone(c)));
    }
  }

  for (const ct of appState.customTiles || []) {
    const pw = allPathways.find((p) => p.id === ct.pathwayId);
    if (!pw) continue;
    const tileCopy = structuredClone(ct.tile);
    applyLessonOverridesToTile(tileCopy);
    pw.tiles.push(tileCopy);
    const nextHex = findAdjacentFreeHex(pw.hexes, occupiedHexes);
    pw.hexes.push(nextHex);
    occupiedHexes.add(`${nextHex.q},${nextHex.r}`);
  }

  for (const cpw of appState.customPathways || []) {
    const pw = structuredClone(cpw);
    applyLessonOverridesToPathway(pw);
    if (!pw.hexes || !pw.hexes.length) {
      const cont = CONTINENTS.find((c) => c.id === pw.continentId) || CONTINENTS[0];
      pw.hexes = allocateClusterNear(cont.centerHex, Math.max(1, pw.tiles.length), occupiedHexes);
    }
    for (const h of pw.hexes) occupiedHexes.add(`${h.q},${h.r}`);
    allPathways.push(pw);
  }

  for (const cc of appState.customCards || []) {
    allCards.push(applyCardOverride(structuredClone(cc)));
  }

  pathwaysMap = new Map(allPathways.map((p) => [p.id, p]));
}

function applyLessonOverridesToPathway(pw) {
  for (const tile of pw.tiles || []) applyLessonOverridesToTile(tile);
}

function applyLessonOverridesToTile(tile) {
  for (const sec of tile.lesson?.sections || []) {
    const ov = appState.lessonOverrides?.[sec.id];
    if (ov) Object.assign(sec, ov);
  }
}

function applyCardOverride(card) {
  const ov = appState.cardOverrides?.[card.id];
  if (ov) Object.assign(card, ov);
  return card;
}

function findAdjacentFreeHex(cluster, occupied) {
  const dirs = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  for (let i = cluster.length - 1; i >= 0; i--) {
    const h = cluster[i];
    for (const [dq, dr] of dirs) {
      const nq = h.q + dq;
      const nr = h.r + dr;
      if (!occupied.has(`${nq},${nr}`)) return { q: nq, r: nr };
    }
  }
  const last = cluster[cluster.length - 1] || { q: 0, r: 0 };
  return { q: last.q + 1, r: last.r };
}

function allocateClusterNear(center, count, occupied) {
  const result = [];
  for (let radius = 1; radius < 18 && result.length < count; radius++) {
    for (let dq = -radius; dq <= radius && result.length < count; dq++) {
      for (let dr = -radius; dr <= radius && result.length < count; dr++) {
        const q = center.q + dq;
        const r = center.r + dr;
        const key = `${q},${r}`;
        if (!occupied.has(key)) {
          result.push({ q, r });
          occupied.add(key);
          while (result.length < count) {
            const adj = findAdjacentFreeHex(result, occupied);
            result.push(adj);
            occupied.add(`${adj.q},${adj.r}`);
          }
        }
      }
    }
  }
  return result;
}

function computeTileCompletionMap() {
  const map = new Map();
  for (const pw of allPathways) {
    for (const t of pw.tiles) {
      const tc = allCards.filter((c) => c.tileId === t.id);
      const seen = tc.filter((c) => appState.progress[c.id] && appState.progress[c.id].reps > 0).length;
      map.set(t.id, {
        seen,
        total: tc.length,
        completed: tc.length > 0 && seen >= tc.length
      });
    }
  }
  return map;
}

function computePathwayStatusMap() {
  const now = Date.now();
  const ignoredTiles = new Set(appState.ignoredTiles);
  const map = new Map();
  for (const pw of allPathways) {
    const pwCards = allCards.filter((c) => c.pathwayId === pw.id && !ignoredTiles.has(c.tileId) && !appState.progress[c.id]?.ignored);
    let dueCount = 0;
    let safeCount = 0;
    for (const c of pwCards) {
      const st = getCardMemoryStatus(appState.progress[c.id], now);
      if (st === 'risk') dueCount++;
      else if (st === 'safe') safeCount++;
    }
    const mastered = pwCards.length > 0 && safeCount >= pwCards.length && dueCount === 0;
    map.set(pw.id, {
      dueCount,
      mastered,
      progressPct: pwCards.length ? Math.round(((safeCount + dueCount) / pwCards.length) * 100) : 0
    });
  }
  return map;
}

function persistAndRefresh() {
  saveAppState(appState);
  rebuildCurriculum();
  mapView.setData({
    continents: CONTINENTS,
    pathways: allPathways,
    tileCompletion: computeTileCompletionMap(),
    pathwayStatus: computePathwayStatusMap(),
    phaseFilter: currentPhase,
    selectedPathwayId: activePathwayId
  });
  updateDueBadge();
}

function updateDueBadge() {
  const now = Date.now();
  const ignoredTiles = new Set(appState.ignoredTiles);
  let dueCount = 0;
  for (const c of allCards) {
    if (ignoredTiles.has(c.tileId)) continue;
    if (getCardMemoryStatus(appState.progress[c.id], now) === 'risk') dueCount++;
  }
  const badge = document.getElementById('due-badge-dot');
  if (dueCount > 0) {
    badge.textContent = dueCount > 99 ? '99+' : String(dueCount);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

/* =========================================================
   HUD & NAVIGATION
   ========================================================= */
function bindGlobalHUD() {
  document.getElementById('brand-reset-btn').addEventListener('click', () => {
    closePathwayDrawer();
    mapView.fitAll(true);
  });

  document.getElementById('btn-zoom-in').addEventListener('click', () => mapView.zoomBy(1.3));
  document.getElementById('btn-zoom-out').addEventListener('click', () => mapView.zoomBy(0.76));
  document.getElementById('btn-zoom-fit').addEventListener('click', () => {
    closePathwayDrawer();
    mapView.fitAll(true);
  });

  document.querySelectorAll('.phase-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.phase-pill').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentPhase = btn.dataset.phase;
      closePathwayDrawer();
      mapView.setPhaseFilter(currentPhase);
    });
  });

  document.getElementById('btn-smart-session').addEventListener('click', () => {
    checkResumeOrStart(() => startKinnuFlowSession({ title: 'Smart Session' }));
  });

  document.getElementById('btn-knowledge-bank').addEventListener('click', () => {
    closePathwayDrawer();
    openKnowledgeBank();
  });

  document.getElementById('btn-challenge').addEventListener('click', () => {
    closePathwayDrawer();
    openChallenge();
  });

  document.getElementById('btn-studio').addEventListener('click', () => {
    closePathwayDrawer();
    openStudio('card');
  });

  document.getElementById('btn-favorites').addEventListener('click', () => {
    closePathwayDrawer();
    openFavoritesModal();
  });

  document.getElementById('btn-search').addEventListener('click', () => {
    closePathwayDrawer();
    openSearchOverlay();
  });
}

/* =========================================================
   PATHWAY DRAWER & LESSON READER
   ========================================================= */
function openPathway(pathwayId) {
  const pw = pathwaysMap.get(pathwayId);
  if (!pw) return;
  activePathwayId = pathwayId;
  mapView.setSelectedPathway(pathwayId, true);

  const cont = CONTINENTS.find((c) => c.id === pw.continentId);
  renderPathwayDrawer({
    rootEl: document.getElementById('pathway-drawer-root'),
    pathway: pw,
    continent: cont,
    cards: allCards,
    state: appState,
    onClose: () => closePathwayDrawer(),
    onStartPathway: (pid) => {
      closePathwayDrawer();
      startPathwaySessionWithBufferCheck(pid);
    },
    onOpenLesson: (pid, tid, secId) => {
      openLesson(pid, tid, secId, true);
    },
    onStartTileSession: (pid, tid) => {
      closePathwayDrawer();
      startKinnuFlowSession({ onlyPathwayId: pid, onlyTileId: tid, title: pathwaysMap.get(pid)?.title || 'Kachel lernen' });
    },
    onToggleIgnoreTile: (tid) => {
      const idx = appState.ignoredTiles.indexOf(tid);
      if (idx >= 0) appState.ignoredTiles.splice(idx, 1);
      else appState.ignoredTiles.push(tid);
      persistAndRefresh();
      openPathway(pathwayId);
    },
    onToggleFavorite: (pid) => {
      const idx = appState.favoritePathways.indexOf(pid);
      if (idx >= 0) {
        appState.favoritePathways.splice(idx, 1);
        showToast('Aus Favoriten entfernt');
      } else {
        appState.favoritePathways.push(pid);
        showToast('Zu Favoriten hinzugefügt');
      }
      persistAndRefresh();
      openPathway(pathwayId);
    },
    onAddTileClick: (pid) => {
      closePathwayDrawer();
      openStudio('card', pid);
    }
  });
}

function closePathwayDrawer() {
  activePathwayId = null;
  const root = document.getElementById('pathway-drawer-root');
  root.classList.add('hidden');
  root.innerHTML = '';
  if (mapView) mapView.setSelectedPathway(null, false);
}

function openLesson(pathwayId, tileId, sectionId = null, allowQuizCta = true) {
  const pw = pathwaysMap.get(pathwayId);
  const tile = pw?.tiles.find((t) => t.id === tileId);
  if (!pw || !tile) return;

  // Reading a lesson manually also marks its sections as seen for Nachschlagen
  for (const s of tile.lesson?.sections || []) {
    if (!appState.learnedSections.includes(s.id)) appState.learnedSections.push(s.id);
  }
  saveAppState(appState);

  renderLessonReader({
    rootEl: document.getElementById('lesson-root'),
    pathway: pw,
    tile,
    focusSectionId: sectionId,
    profile: appState.profile,
    onProfilePatch: (patch) => {
      Object.assign(appState.profile, patch);
      applyProfilePreferences();
      saveAppState(appState);
    },
    onClose: () => {},
    onStartQuiz: allowQuizCta
      ? (pid, tid) => {
          closePathwayDrawer();
          startKinnuFlowSession({ onlyPathwayId: pid, onlyTileId: tid, title: tile.title });
        }
      : null,
    onOpenLightbox: openLightbox
  });
}

/* =========================================================
   AUTHENTIC KINNU ● READ -> 🛡 TEST SESSION ORCHESTRATION
   ========================================================= */
function startPathwaySessionWithBufferCheck(pathwayId) {
  const now = Date.now();
  const pwCards = allCards.filter((c) => c.pathwayId === pathwayId);
  const dueCount = pwCards.filter((c) => getCardMemoryStatus(appState.progress[c.id], now) === 'risk').length;

  if (dueCount >= 8) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div style="font-size:44px;">🛡</div>
        <h3>Dein Puffer für neues Wissen ist voll</h3>
        <p>In diesem Modul sind ${dueCount} Karten fällig. Frische zuerst deine bestehenden Memory Shields auf, damit das Wissen dauerhaft sitzt!</p>
        <button class="btn-coral-full" id="buf-strengthen" style="margin-bottom:10px;">OK, zuerst auffrischen</button>
        <button class="modal-btn-outline" id="buf-override" style="margin-bottom:0;">Trotzdem weiterlernen</button>
      </div>
    `;
    modal.querySelector('#buf-strengthen').addEventListener('click', () => {
      modal.classList.add('hidden');
      startKinnuFlowSession({ onlyPathwayId: pathwayId, onlyReviews: true, title: `${pathwaysMap.get(pathwayId)?.title} · Auffrischen` });
    });
    modal.querySelector('#buf-override').addEventListener('click', () => {
      modal.classList.add('hidden');
      startKinnuFlowSession({ onlyPathwayId: pathwayId, title: pathwaysMap.get(pathwayId)?.title || 'Lernen' });
    });
    return;
  }

  startKinnuFlowSession({ onlyPathwayId: pathwayId, title: pathwaysMap.get(pathwayId)?.title || 'Lernen' });
}

function checkResumeOrStart(startFreshFn) {
  const paused = appState.pausedSession;
  if (paused && paused.dateKey === getTodayKey() && Array.isArray(paused.steps) && paused.index < paused.steps.length) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div style="font-size:42px;">⚡</div>
        <h3>Vorherige Session fortsetzen?</h3>
        <p>Du hast heute bereits eine Session begonnen (${paused.index}/${paused.steps.length} Schritte erledigt). Möchtest du genau dort weitermachen?</p>
        <button class="btn-coral-full" id="res-continue" style="margin-bottom:10px;">Vorherige Session fortsetzen</button>
        <button class="modal-btn-outline" id="res-new" style="margin-bottom:0;">Neue Session starten</button>
      </div>
    `;
    modal.querySelector('#res-continue').addEventListener('click', () => {
      modal.classList.add('hidden');
      const cardMap = new Map(allCards.map((c) => [c.id, c]));
      const steps = paused.steps
        .map((st) => {
          if (st.kind === 'read') return st;
          const card = cardMap.get(st.cardId);
          return card ? { kind: 'card', card, mode: st.mode, isBonusReview: st.isBonusReview, isRetry: st.isRetry } : null;
        })
        .filter(Boolean);
      appState.pausedSession = null;
      saveAppState(appState);
      if (steps.length) {
        launchSession(steps, {
          title: paused.title,
          initialIndex: Math.min(paused.index, steps.length - 1),
          initialResults: paused.results || []
        });
      } else {
        startFreshFn();
      }
    });
    modal.querySelector('#res-new').addEventListener('click', () => {
      modal.classList.add('hidden');
      appState.pausedSession = null;
      saveAppState(appState);
      startFreshFn();
    });
    return;
  }
  startFreshFn();
}

function startKinnuFlowSession(options = {}) {
  const steps = buildKinnuSession({
    pathways: allPathways,
    allCards,
    progressMap: appState.progress,
    learnedSectionsSet: new Set(appState.learnedSections || []),
    ignoredTilesSet: new Set(appState.ignoredTiles || []),
    onlyPathwayId: options.onlyPathwayId || null,
    onlyTileId: options.onlyTileId || null,
    onlyReviews: Boolean(options.onlyReviews),
    maxNewSections: options.onlyTileId ? 4 : 2
  });

  if (!steps.length) {
    showToast('Keine aktiven Inhalte in dieser Auswahl gefunden.');
    return;
  }
  launchSession(steps, { title: options.title || 'Smart Session' });
}

function launchSession(steps, { title, isChallenge = false, initialIndex = 0, initialResults = [] }) {
  new SessionController({
    rootEl: document.getElementById('session-root'),
    steps,
    pathwaysMap,
    state: appState,
    sessionTitle: title,
    isChallenge,
    initialIndex,
    initialResults,
    onSectionLearned: (sectionId) => {
      if (!appState.learnedSections.includes(sectionId)) {
        appState.learnedSections.push(sectionId);
      }
      recordStudyActivity(appState, { secondsDelta: 25 });
      saveAppState(appState);
    },
    onEditLesson: (sectionId, patch) => {
      appState.lessonOverrides[sectionId] = { ...(appState.lessonOverrides[sectionId] || {}), ...patch };
      saveAppState(appState);
      showToast('Lektionstext lokal gespeichert!');
    },
    onCardReviewed: (cardId, nextFsrsState) => {
      appState.progress[cardId] = nextFsrsState;
      recordStudyActivity(appState, { shieldsDelta: 1, secondsDelta: 12 });
      saveAppState(appState);
    },
    onIgnoreCard: (cardId) => {
      appState.progress[cardId] = {
        ...(appState.progress[cardId] || { id: cardId, state: 'new', stability: 0, difficulty: 5, reps: 0, lapses: 0 }),
        ignored: true
      };
      saveAppState(appState);
      showToast('Frage ignoriert (in Knowledge Bank reaktivierbar).');
    },
    onEditCard: (cardId, patch) => {
      appState.cardOverrides[cardId] = { ...(appState.cardOverrides[cardId] || {}), ...patch };
      saveAppState(appState);
      showToast('Karte lokal aktualisiert!');
    },
    onLookUp: (pid, tid, secId) => {
      openLesson(pid, tid, secId, false);
    },
    onProfilePatch: (patch) => {
      Object.assign(appState.profile, patch);
      applyProfilePreferences();
      saveAppState(appState);
    },
    onOpenLightbox: openLightbox,
    onPauseSave: (snapshot) => {
      appState.pausedSession = { ...snapshot, dateKey: getTodayKey() };
      recordStudyActivity(appState, { secondsDelta: snapshot.elapsedSeconds || 0 });
      persistAndRefresh();
      showToast('Session für heute pausiert.');
    },
    onFinish: ({ seconds, crownWon }) => {
      appState.pausedSession = null;
      recordStudyActivity(appState, { secondsDelta: Math.max(0, seconds - steps.length * 8), crown: crownWon });
      persistAndRefresh();
    },
    onCancel: () => {
      persistAndRefresh();
    }
  });
}

/* =========================================================
   KNOWLEDGE BANK, DAILY CHALLENGE & MOBILE STUDIO
   ========================================================= */
function openKnowledgeBank() {
  renderKnowledgeBank({
    rootEl: document.getElementById('knowledge-bank-root'),
    pathways: allPathways,
    cards: allCards,
    state: appState,
    onClose: () => persistAndRefresh(),
    onStartStrengthen: () => startKinnuFlowSession({ onlyReviews: true, title: 'Wissen auffrischen' }),
    onOpenPathway: (pid) => openPathway(pid),
    onOpenLesson: (pid, tid, secId) => openLesson(pid, tid, secId, true),
    onOpenLightbox: openLightbox,
    onRestoreIgnoredCard: (cardId) => {
      if (appState.progress[cardId]) appState.progress[cardId].ignored = false;
      persistAndRefresh();
      showToast('Karte wieder aktiviert!');
    },
    onUpdateProfile: (patch) => {
      Object.assign(appState.profile, patch);
      applyProfilePreferences();
      saveAppState(appState);
      showToast('Einstellungen gespeichert.');
    },
    onOpenStudioBackup: () => openStudio('packs')
  });
}

function openChallenge() {
  renderChallengeSplash({
    rootEl: document.getElementById('challenge-root'),
    profileName: appState.profile.name,
    goldCrowns: appState.stats.goldCrowns || 0,
    diamondCrowns: appState.stats.diamondCrowns || 0,
    onClose: () => {},
    onPlay: () => {
      const pool = allCards
        .filter((c) => !appState.progress[c.id]?.ignored && !appState.ignoredTiles.includes(c.tileId))
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, 10)
        .map((card) => ({ kind: 'card', card, mode: 'shield' }));
      launchSession(pool, { title: 'Tages-Challenge', isChallenge: true });
    }
  });
}

function openStudio(initialTab = 'tools', preselectedPathwayId = null) {
  renderStudioView({
    rootEl: document.getElementById('studio-root'),
    continents: CONTINENTS,
    pathways: allPathways,
    state: appState,
    initialTab,
    preselectedPathwayId,
    onClose: () => persistAndRefresh(),
    onAddCard: (card) => {
      appState.customCards.push(card);
      persistAndRefresh();
    },
    onAddPathway: (pw) => {
      appState.customPathways.push(pw);
      persistAndRefresh();
    },
    onAddTile: (pathwayId, tile) => {
      appState.customTiles.push({ pathwayId, tile });
      persistAndRefresh();
    },
    onAddCustomTool: (tool) => {
      appState.customTools.push(tool);
      saveAppState(appState);
    },
    onImportContentPack: (pack) => {
      let addedPw = 0, addedTiles = 0, addedCards = 0, addedTools = 0;
      if (Array.isArray(pack.pathways)) {
        for (const p of pack.pathways) {
          if (p.id && p.title && !pathwaysMap.has(p.id)) {
            appState.customPathways.push(p);
            addedPw++;
          }
        }
      }
      if (Array.isArray(pack.tiles)) {
        for (const t of pack.tiles) {
          if (t.pathwayId && t.tile) {
            appState.customTiles.push(t);
            addedTiles++;
          }
        }
      }
      if (Array.isArray(pack.cards)) {
        const existingIds = new Set(allCards.map((c) => c.id));
        for (const c of pack.cards) {
          const id = c.id || `pack_c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          if (!existingIds.has(id) && c.pathwayId && c.tileId && c.prompt) {
            appState.customCards.push({ ...c, id });
            addedCards++;
          }
        }
      }
      if (Array.isArray(pack.tools)) {
        for (const tl of pack.tools) {
          if (tl.name && tl.criteria) {
            appState.customTools.push({ ...tl, id: tl.id || `pack_t_${Date.now()}`, kind: 'score' });
            addedTools++;
          }
        }
      }
      persistAndRefresh();
      return `${addedPw} Module, ${addedTiles} Kacheln, ${addedCards} Karten, ${addedTools} Tools`;
    },
    onExportBackup: () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `klinika-backup-${getTodayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup heruntergeladen!');
    },
    onRestoreBackup: (parsed) => {
      appState = { ...appState, ...parsed };
      applyProfilePreferences();
      persistAndRefresh();
    },
    onShowToast: showToast
  });
}

/* =========================================================
   GLOBAL SEARCH, FAVORITES & LIGHTBOX
   ========================================================= */
function openSearchOverlay() {
  const root = document.getElementById('search-root');
  root.classList.remove('hidden');
  root.classList.add('fullscreen');

  root.innerHTML = `
    <div class="search-shell">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
        <input type="search" class="form-input" id="global-search-input" placeholder="Suche: STEMI, Lasix, BGA, Kalium, McIsaac, Boss-Case..." autofocus />
        <button class="session-close-x" id="search-close" aria-label="Schließen">✕</button>
      </div>
      <div id="search-results" style="flex:1;overflow-y:auto;"></div>
    </div>
  `;

  const input = root.querySelector('#global-search-input');
  const resultsEl = root.querySelector('#search-results');

  const close = () => {
    root.classList.add('hidden');
    root.classList.remove('fullscreen');
  };
  root.querySelector('#search-close').addEventListener('click', close);

  const runSearch = (q) => {
    const term = q.trim().toLowerCase();
    const hits = [];
    for (const pw of allPathways) {
      if (!term || pw.title.toLowerCase().includes(term) || pw.subtitle.toLowerCase().includes(term)) {
        hits.push({ kind: 'Modul', title: pw.title, sub: pw.subtitle, color: pw.accent, action: () => { close(); openPathway(pw.id); } });
      }
      for (const t of pw.tiles) {
        const textBlob = `${t.title} ${(t.lesson?.sections || []).map((s) => `${s.heading} ${(s.paragraphs || []).join(' ')} ${s.austriaNote || ''} ${s.redFlag || ''}`).join(' ')}`.toLowerCase();
        if (term && textBlob.includes(term)) {
          hits.push({ kind: 'Lektion', title: t.title, sub: pw.title, color: pw.accent, action: () => { close(); openLesson(pw.id, t.id, null, true); } });
        }
      }
    }

    resultsEl.innerHTML = hits.length
      ? hits.slice(0, 30).map((h, i) => `
          <button class="search-result-item" data-hit="${i}">
            <div style="min-width:0;">
              <div style="font-size:15px;font-weight:900;color:#FFFFFF;">${h.title}</div>
              <div style="font-size:12.5px;font-weight:600;color:#9CA3AF;margin-top:2px;">${h.sub}</div>
            </div>
            <span class="search-type-pill" style="background:${h.color}30;color:${h.color};">${h.kind}</span>
          </button>
        `).join('')
      : `<div style="text-align:center;color:#767B88;padding:30px;font-weight:700;">Keine Treffer für "${q}"</div>`;

    resultsEl.querySelectorAll('[data-hit]').forEach((btn) => {
      btn.addEventListener('click', () => hits[Number(btn.dataset.hit)].action());
    });
  };

  input.addEventListener('input', () => runSearch(input.value));
  runSearch('');
}

function openFavoritesModal() {
  const modal = document.getElementById('modal-root');
  modal.classList.remove('hidden');
  const favPws = appState.favoritePathways.map((id) => pathwaysMap.get(id)).filter(Boolean);

  modal.innerHTML = `
    <div class="modal-card dark" style="max-width:420px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;">💛 Favoriten &amp; Schnellzugriff</h3>
        <button id="fav-close" style="color:#9CA3AF;font-size:20px;font-weight:900;">✕</button>
      </div>
      ${favPws.length
        ? favPws.map((pw) => `
            <button class="search-result-item" data-fav-pw="${pw.id}" style="margin-bottom:8px;">
              <div>
                <div style="font-weight:900;font-size:15px;">${pw.title}</div>
                <div style="font-size:12px;color:#9CA3AF;">${pw.tiles.length} Kacheln</div>
              </div>
              <span style="width:14px;height:14px;border-radius:50%;background:${pw.accent};"></span>
            </button>
          `).join('')
        : '<p style="font-size:13.5px;">Noch keine Favoriten markiert. Tippe auf das Herz in einem Modul, um es hier anzupinnen.</p>'}
      <button class="btn-coral-full" id="fav-open-tools" style="margin-top:8px;">🩺 Klinik-Rechner &amp; Scores öffnen</button>
    </div>
  `;

  modal.querySelector('#fav-close').addEventListener('click', () => modal.classList.add('hidden'));
  modal.querySelectorAll('[data-fav-pw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.classList.add('hidden');
      openPathway(btn.dataset.favPw);
    });
  });
  modal.querySelector('#fav-open-tools').addEventListener('click', () => {
    modal.classList.add('hidden');
    openStudio('tools');
  });
}

function openLightbox(src, caption = '') {
  const lb = document.getElementById('lightbox-root');
  lb.classList.remove('hidden');
  lb.innerHTML = `
    <button id="lb-close" style="position:absolute;top:calc(16px + var(--safe-top));right:18px;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,0.16);color:#FFF;font-size:22px;font-weight:900;">✕</button>
    <img src="${src}" alt="${caption}" />
    ${caption ? `<div style="margin-top:14px;max-width:600px;text-align:center;font-size:13px;color:#D1D5DB;font-weight:700;">${caption}</div>` : ''}
  `;
  const close = () => lb.classList.add('hidden');
  lb.querySelector('#lb-close').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); }, { once: true });
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();

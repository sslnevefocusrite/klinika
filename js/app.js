/**
 * ÖÄK Ausbildungs-Kompass (Demo Branch) · Main Application Controller
 * 4-Tab Institutional App:
 *  1. Atlas (Light Interactive Hex Map + Structured KEF/RZ-V List Toggle)
 *  2. Rasterzeugnis (Location, Rotation, PDF Upload, Quality Feedback & Live Demo-Sync)
 *  3. Wissen (FSRS Overview, Memory Prediction & Station/Ordi Reference Library)
 *  4. Kammer-View (Live Austrian Executive Dashboard: "Wer macht was wo?")
 */

import { CONTINENTS } from './data/continents.js';
import { getOeakLogoSVG } from './data/oeakData.js';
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
import { renderStudioView } from './views/studioView.js';
import { renderOeakOnboarding } from './views/oeakOnboardingView.js';
import { renderOeakRasterView } from './views/oeakRasterView.js';
import { renderOeakChamberView } from './views/oeakChamberView.js';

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
let currentTab = 'atlas';
let atlasMode = 'map'; // 'map' | 'list'
let activePathwayId = null;

let allPathways = [];
let allCards = [];
let pathwaysMap = new Map();

async function init() {
  appState = await loadAppState();
  applyProfilePreferences();
  rebuildCurriculum();

  document.getElementById('oeak-logo-slot').innerHTML = getOeakLogoSVG(34);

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

  bindShellNavigation();
  updateTopLocationPill();
  updateDueBadge();
  registerServiceWorker();

  // Launch ÖÄK Onboarding on first visit so doctors naturally set location/rotation/Rasterzeugnis!
  if (!appState.oeakProfile?.onboarded) {
    openOnboarding();
  }
}

function applyProfilePreferences() {
  setSoundEnabled(appState.profile.soundEnabled);
  setHapticsEnabled(appState.profile.hapticsEnabled !== false);
  document.documentElement.style.setProperty('--lesson-font-scale', String(appState.profile.lessonFontScale || 1));
  document.documentElement.classList.toggle('font-scale-all', Boolean(appState.profile.fontEverywhere));
}

function updateTopLocationPill() {
  const pill = document.getElementById('btn-top-location');
  const p = appState.oeakProfile || {};
  const shortInst = (p.institution || 'AKH Wien').split('(')[0].trim();
  pill.textContent = `${p.bundesland || 'Wien'} · ${shortInst}`;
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
    for (const c of mod.cards) allCards.push(applyCardOverride(structuredClone(c)));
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
      map.set(t.id, { seen, total: tc.length, completed: tc.length > 0 && seen >= tc.length });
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
    map.set(pw.id, {
      dueCount,
      mastered: pwCards.length > 0 && safeCount >= pwCards.length && dueCount === 0,
      progressPct: pwCards.length ? Math.round(((safeCount + dueCount) / pwCards.length) * 100) : 0
    });
  }
  return map;
}

function persistAndRefresh() {
  saveAppState(appState);
  rebuildCurriculum();
  updateTopLocationPill();
  mapView.setData({
    continents: CONTINENTS,
    pathways: allPathways,
    tileCompletion: computeTileCompletionMap(),
    pathwayStatus: computePathwayStatusMap(),
    phaseFilter: currentPhase,
    selectedPathwayId: activePathwayId
  });
  updateDueBadge();
  if (atlasMode === 'list') renderAtlasList();
  if (currentTab === 'raster') renderRasterTab();
  if (currentTab === 'wissen') renderWissenTab();
  if (currentTab === 'kammer') renderKammerTab();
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
   4-TAB SHELL NAVIGATION & ONBOARDING
   ========================================================= */
function switchTab(tabName) {
  currentTab = tabName;
  closePathwayDrawer();
  ['atlas', 'raster', 'wissen', 'kammer'].forEach((t) => {
    document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tabName);
  });
  document.querySelectorAll('.oeak-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === tabName);
  });
  if (tabName === 'atlas') {
    requestAnimationFrame(() => mapView.updateTransform());
  } else if (tabName === 'raster') {
    renderRasterTab();
  } else if (tabName === 'wissen') {
    renderWissenTab();
  } else if (tabName === 'kammer') {
    renderKammerTab();
  }
}

function bindShellNavigation() {
  document.querySelectorAll('.oeak-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.nav));
  });

  document.getElementById('brand-reset-btn').addEventListener('click', () => {
    switchTab('atlas');
    setAtlasMode('map');
    mapView.fitAll(true);
  });

  document.getElementById('btn-top-location').addEventListener('click', () => switchTab('raster'));
  document.getElementById('btn-search').addEventListener('click', () => openSearchOverlay());
  document.getElementById('btn-studio').addEventListener('click', () => openStudio('tools'));

  document.getElementById('btn-zoom-in').addEventListener('click', () => mapView.zoomBy(1.3));
  document.getElementById('btn-zoom-out').addEventListener('click', () => mapView.zoomBy(0.76));
  document.getElementById('btn-zoom-fit').addEventListener('click', () => {
    closePathwayDrawer();
    mapView.fitAll(true);
  });

  document.getElementById('btn-smart-session').addEventListener('click', () => {
    checkResumeOrStart(() => startKinnuFlowSession({ title: 'ÖÄK Tages-Einheit' }));
  });

  document.querySelectorAll('[data-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-phase]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentPhase = btn.dataset.phase;
      closePathwayDrawer();
      mapView.setPhaseFilter(currentPhase);
      if (atlasMode === 'list') renderAtlasList();
    });
  });

  document.getElementById('btn-view-map').addEventListener('click', () => setAtlasMode('map'));
  document.getElementById('btn-view-list').addEventListener('click', () => setAtlasMode('list'));
}

function setAtlasMode(mode) {
  atlasMode = mode;
  document.getElementById('btn-view-map').classList.toggle('active', mode === 'map');
  document.getElementById('btn-view-list').classList.toggle('active', mode === 'list');
  document.getElementById('atlas-list-overlay').classList.toggle('hidden', mode !== 'list');
  if (mode === 'list') renderAtlasList();
}

function renderAtlasList() {
  const el = document.getElementById('atlas-list-overlay');
  const filteredConts = CONTINENTS.filter((c) => currentPhase === 'all' || c.phase === currentPhase);
  el.innerHTML = `
    <div style="max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding-bottom:68px;">
      ${filteredConts.map((cont) => {
        const pws = allPathways.filter((p) => p.continentId === cont.id);
        return `
          <section class="oeak-panel">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <div>
                <span class="oeak-tag" style="color:${cont.badgeColor};">${cont.phaseLabel}</span>
                <h3 style="margin:0;">${cont.name}</h3>
              </div>
              <span class="oeak-status-badge">${pws.length} Module</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${pws.map((pw) => {
                const pwCards = allCards.filter((c) => c.pathwayId === pw.id);
                const seen = pwCards.filter((c) => appState.progress[c.id]?.reps > 0).length;
                const pct = pwCards.length ? Math.round((seen / pwCards.length) * 100) : 0;
                return `
                  <button class="oeak-raster-row" data-list-pw="${pw.id}">
                    <div style="flex:1;min-width:0;text-align:left;">
                      <div style="font-size:14px;font-weight:800;color:#012034;">
                        ${pw.title} ${pw.isPilot ? '<span style="color:#006EB3;font-size:11px;">★ Ausgebaut</span>' : ''}
                      </div>
                      <div style="font-size:12px;color:#5A6B7D;">${pw.subtitle}</div>
                    </div>
                    <span class="oeak-status-badge ${pct >= 80 ? 'ok' : pct > 0 ? 'prog' : ''}">${pct}%</span>
                  </button>
                `;
              }).join('')}
            </div>
          </section>
        `;
      }).join('')}
    </div>
  `;
  el.querySelectorAll('[data-list-pw]').forEach((btn) => {
    btn.addEventListener('click', () => openPathway(btn.dataset.listPw));
  });
}

function openOnboarding() {
  renderOeakOnboarding({
    rootEl: document.getElementById('onboarding-root'),
    state: appState,
    onComplete: (oeakProf) => {
      appState.oeakProfile = oeakProf;
      appState.profile.name = oeakProf.name;
      if (oeakProf.uploadedRasterFile) {
        appState.oeakUploads.unshift({ name: oeakProf.uploadedRasterFile, date: new Date().toLocaleDateString('de-AT') });
      }
      if (oeakProf.phase === 'amufm') {
        currentPhase = 'amufm';
      } else if (oeakProf.phase === 'kammer') {
        switchTab('kammer');
      }
      persistAndRefresh();
      showToast(`Willkommen, ${oeakProf.name}! Profil mit ${oeakProf.laek} synchronisiert.`);
    },
    onSkipDemo: (draft) => {
      appState.oeakProfile = { ...appState.oeakProfile, ...draft, onboarded: true, lastSyncAt: new Date().toISOString() };
      persistAndRefresh();
    }
  });
}

function renderRasterTab() {
  renderOeakRasterView({
    containerEl: document.getElementById('tab-raster'),
    pathways: allPathways,
    cards: allCards,
    state: appState,
    onUpdateOeakProfile: (patch) => {
      appState.oeakProfile = { ...appState.oeakProfile, ...patch };
      persistAndRefresh();
      showToast('Standort & Rotation aktualisiert und synchronisiert!');
    },
    onUploadRasterDoc: (doc) => {
      appState.oeakUploads.unshift(doc);
      appState.oeakProfile.lastSyncAt = new Date().toISOString();
      persistAndRefresh();
      showToast(`Rasterzeugnis-Nachweis "${doc.name}" hinterlegt!`);
    },
    onSubmitFeedback: (fb) => {
      appState.oeakFeedback = fb;
      appState.oeakProfile.lastSyncAt = new Date().toISOString();
      persistAndRefresh();
      showToast('Anonymes Qualitäts-Feedback ans Lagebild übermittelt!');
    },
    onManualSync: () => {
      appState.oeakProfile.lastSyncAt = new Date().toISOString();
      persistAndRefresh();
      showToast(`Stand mit ${appState.oeakProfile.laek || 'ÖÄK'} abgeglichen (Demo).`);
    },
    onOpenPathway: (pid) => {
      switchTab('atlas');
      openPathway(pid);
    },
    onOpenChamberView: () => switchTab('kammer')
  });
}

function renderWissenTab() {
  const container = document.getElementById('tab-wissen');
  renderKnowledgeBank({
    rootEl: container,
    pathways: allPathways,
    cards: allCards,
    state: appState,
    onClose: () => switchTab('atlas'),
    onStartStrengthen: () => startKinnuFlowSession({ onlyReviews: true, title: 'Wissen auffrischen' }),
    onOpenPathway: (pid) => {
      switchTab('atlas');
      openPathway(pid);
    },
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
  // Keep Wissen embedded inside its tab panel instead of fullscreen overlay
  container.classList.remove('fullscreen');
}

function renderKammerTab() {
  renderOeakChamberView({
    containerEl: document.getElementById('tab-kammer'),
    cards: allCards,
    state: appState,
    onReplayOnboarding: () => openOnboarding(),
    onShowToast: showToast
  });
}

/* =========================================================
   PATHWAY DRAWER, LESSON READER & SESSION ORCHESTRATION
   ========================================================= */
function openPathway(pathwayId) {
  const pw = pathwaysMap.get(pathwayId);
  if (!pw) return;
  activePathwayId = pathwayId;
  if (atlasMode === 'map') mapView.setSelectedPathway(pathwayId, true);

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
      startKinnuFlowSession({ onlyPathwayId: pid, title: pathwaysMap.get(pid)?.title || 'Lernen' });
    },
    onOpenLesson: (pid, tid, secId) => openLesson(pid, tid, secId, true),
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
      if (idx >= 0) appState.favoritePathways.splice(idx, 1);
      else appState.favoritePathways.push(pid);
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

function checkResumeOrStart(startFreshFn) {
  const paused = appState.pausedSession;
  if (paused && paused.dateKey === getTodayKey() && Array.isArray(paused.steps) && paused.index < paused.steps.length) {
    const modal = document.getElementById('modal-root');
    modal.classList.remove('hidden');
    modal.innerHTML = `
      <div class="modal-card">
        <div style="font-size:40px;">⚡</div>
        <h3>Vorherige Einheit fortsetzen?</h3>
        <p>Sie haben heute bereits eine Einheit begonnen (${paused.index}/${paused.steps.length} Schritte).</p>
        <button class="btn-coral-full" id="res-continue" style="margin-bottom:10px;">Fortsetzen</button>
        <button class="modal-btn-outline" id="res-new" style="margin-bottom:0;">Neu starten</button>
      </div>
    `;
    modal.querySelector('#res-continue').addEventListener('click', () => {
      modal.classList.add('hidden');
      const cardMap = new Map(allCards.map((c) => [c.id, c]));
      const steps = paused.steps
        .map((st) => st.kind === 'read' ? st : (cardMap.get(st.cardId) ? { kind: 'card', card: cardMap.get(st.cardId), mode: st.mode, isBonusReview: st.isBonusReview, isRetry: st.isRetry } : null))
        .filter(Boolean);
      appState.pausedSession = null;
      saveAppState(appState);
      if (steps.length) launchSession(steps, { title: paused.title, initialIndex: Math.min(paused.index, steps.length - 1), initialResults: paused.results || [] });
      else startFreshFn();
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
    showToast('Keine aktiven Inhalte in dieser Auswahl.');
    return;
  }
  launchSession(steps, { title: options.title || 'ÖÄK Lerneinheit' });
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
      if (!appState.learnedSections.includes(sectionId)) appState.learnedSections.push(sectionId);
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
      showToast('Frage ignoriert.');
    },
    onEditCard: (cardId, patch) => {
      appState.cardOverrides[cardId] = { ...(appState.cardOverrides[cardId] || {}), ...patch };
      saveAppState(appState);
      showToast('Karte aktualisiert!');
    },
    onLookUp: (pid, tid, secId) => openLesson(pid, tid, secId, false),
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
      showToast('Einheit für heute pausiert.');
    },
    onFinish: ({ seconds, crownWon }) => {
      appState.pausedSession = null;
      appState.oeakProfile.lastSyncAt = new Date().toISOString();
      recordStudyActivity(appState, { secondsDelta: Math.max(0, seconds - steps.length * 8), crown: crownWon });
      persistAndRefresh();
    },
    onCancel: () => persistAndRefresh()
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
    onAddCard: (card) => { appState.customCards.push(card); persistAndRefresh(); },
    onAddPathway: (pw) => { appState.customPathways.push(pw); persistAndRefresh(); },
    onAddTile: (pathwayId, tile) => { appState.customTiles.push({ pathwayId, tile }); persistAndRefresh(); },
    onAddCustomTool: (tool) => { appState.customTools.push(tool); saveAppState(appState); },
    onImportContentPack: (pack) => {
      let a = 0, b = 0, c = 0, d = 0;
      if (Array.isArray(pack.pathways)) for (const p of pack.pathways) if (p.id && p.title && !pathwaysMap.has(p.id)) { appState.customPathways.push(p); a++; }
      if (Array.isArray(pack.tiles)) for (const t of pack.tiles) if (t.pathwayId && t.tile) { appState.customTiles.push(t); b++; }
      if (Array.isArray(pack.cards)) {
        const ex = new Set(allCards.map((x) => x.id));
        for (const crd of pack.cards) {
          const id = crd.id || `pack_c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
          if (!ex.has(id) && crd.pathwayId && crd.tileId && crd.prompt) { appState.customCards.push({ ...crd, id }); c++; }
        }
      }
      if (Array.isArray(pack.tools)) for (const tl of pack.tools) if (tl.name && tl.criteria) { appState.customTools.push({ ...tl, id: tl.id || `pack_t_${Date.now()}`, kind: 'score' }); d++; }
      persistAndRefresh();
      return `${a} Module, ${b} Kacheln, ${c} Karten, ${d} Tools`;
    },
    onExportBackup: () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `oeak-demo-backup-${getTodayKey()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup heruntergeladen!');
    },
    onRestoreBackup: (parsed) => { appState = { ...appState, ...parsed }; applyProfilePreferences(); persistAndRefresh(); },
    onShowToast: showToast
  });
}

function openSearchOverlay() {
  const root = document.getElementById('search-root');
  root.classList.remove('hidden');
  root.classList.add('fullscreen');
  root.innerHTML = `
    <div class="search-shell">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
        <input type="search" class="form-input" id="global-search-input" placeholder="Suche: STEMI, Lasix, BGA, Kalium, Rasterzeugnis..." autofocus />
        <button class="session-close-x" id="search-close" aria-label="Schließen">✕</button>
      </div>
      <div id="search-results" style="flex:1;overflow-y:auto;"></div>
    </div>
  `;
  const input = root.querySelector('#global-search-input');
  const resultsEl = root.querySelector('#search-results');
  const close = () => { root.classList.add('hidden'); root.classList.remove('fullscreen'); };
  root.querySelector('#search-close').addEventListener('click', close);

  const runSearch = (q) => {
    const term = q.trim().toLowerCase();
    const hits = [];
    for (const pw of allPathways) {
      if (!term || pw.title.toLowerCase().includes(term) || pw.subtitle.toLowerCase().includes(term)) {
        hits.push({ kind: 'Modul', title: pw.title, sub: pw.subtitle, color: pw.accent, action: () => { close(); switchTab('atlas'); openPathway(pw.id); } });
      }
      for (const t of pw.tiles) {
        const blob = `${t.title} ${(t.lesson?.sections || []).map((s) => `${s.heading} ${(s.paragraphs || []).join(' ')}`).join(' ')}`.toLowerCase();
        if (term && blob.includes(term)) {
          hits.push({ kind: 'Lektion', title: t.title, sub: pw.title, color: pw.accent, action: () => { close(); openLesson(pw.id, t.id, null, true); } });
        }
      }
    }
    resultsEl.innerHTML = hits.length
      ? hits.slice(0, 30).map((h, i) => `
          <button class="search-result-item" data-hit="${i}">
            <div style="min-width:0;">
              <div style="font-size:15px;font-weight:800;">${h.title}</div>
              <div style="font-size:12.5px;color:#5A6B7D;margin-top:2px;">${h.sub}</div>
            </div>
            <span class="search-type-pill" style="background:${h.color}22;color:${h.color};">${h.kind}</span>
          </button>
        `).join('')
      : `<div style="text-align:center;color:#6C7D8F;padding:30px;font-weight:700;">Keine Treffer für "${q}"</div>`;
    resultsEl.querySelectorAll('[data-hit]').forEach((btn) => btn.addEventListener('click', () => hits[Number(btn.dataset.hit)].action()));
  };
  input.addEventListener('input', () => runSearch(input.value));
  runSearch('');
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
  setTimeout(() => el.remove(), 3100);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();

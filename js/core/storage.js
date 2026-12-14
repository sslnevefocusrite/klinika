/**
 * Isolated Offline Storage for ÖÄK Ausbildungs-Kompass Demo
 * Completely separate DB_NAME from private Klinika app so data never collides on GitHub Pages!
 */

const DB_NAME = 'oeak_demo_db_v1';
const STORE_NAME = 'kv';
const FALLBACK_KEY = 'oeak_demo_state_v1';

const DEFAULT_STATE = {
  version: 2,
  profile: {
    name: 'Dr. Michael Apata',
    targetExamTitle: 'Abschluss Basisausbildung',
    targetExamDate: '2027-06-30',
    soundEnabled: true,
    hapticsEnabled: true,
    lessonFontScale: 1,
    fontEverywhere: false,
    readerLightMode: true
  },
  oeakProfile: {
    onboarded: false,
    name: 'Dr. Michael Apata',
    arztnummer: 'ÖÄK-41892-W',
    phase: 'basis',
    bundesland: 'Wien',
    laek: 'Ärztekammer für Wien',
    institution: 'AKH Wien (MedUni Wien)',
    department: 'Innere Medizin (Allgemein / Station)',
    startDate: '2026-10-01',
    completedMonths: 2,
    uploadedRasterFile: null,
    shareLocation: true,
    shareCompetencies: true,
    shareFeedback: true,
    lastSyncAt: null
  },
  oeakUploads: [],
  oeakFeedback: {
    onboarding: 4,
    supervision: 4,
    workload: 3,
    note: ''
  },
  stats: {
    totalSeconds: 0,
    currentStreak: 0,
    bestStreak: 0,
    mostShieldsInDay: 0,
    mostSecondsInDay: 0,
    goldCrowns: 0,
    diamondCrowns: 0,
    dailyLog: {}
  },
  progress: {},
  learnedSections: [],
  ignoredTiles: [],
  favoritePathways: ['acs', 'dyspnoe'],
  cardOverrides: {},
  lessonOverrides: {},
  customPathways: [],
  customTiles: [],
  customCards: [],
  customTools: [],
  pausedSession: null
};

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (!('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function deepMergeDefault(raw) {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_STATE);
  return {
    ...structuredClone(DEFAULT_STATE),
    ...raw,
    profile: { ...DEFAULT_STATE.profile, ...(raw.profile || {}) },
    oeakProfile: { ...DEFAULT_STATE.oeakProfile, ...(raw.oeakProfile || {}) },
    oeakUploads: Array.isArray(raw.oeakUploads) ? raw.oeakUploads : [],
    oeakFeedback: { ...DEFAULT_STATE.oeakFeedback, ...(raw.oeakFeedback || {}) },
    stats: {
      ...DEFAULT_STATE.stats,
      ...(raw.stats || {}),
      dailyLog: { ...(raw.stats?.dailyLog || {}) }
    },
    progress: { ...(raw.progress || {}) },
    learnedSections: Array.isArray(raw.learnedSections) ? raw.learnedSections : [],
    ignoredTiles: Array.isArray(raw.ignoredTiles) ? raw.ignoredTiles : [],
    favoritePathways: Array.isArray(raw.favoritePathways) ? raw.favoritePathways : DEFAULT_STATE.favoritePathways,
    cardOverrides: { ...(raw.cardOverrides || {}) },
    lessonOverrides: { ...(raw.lessonOverrides || {}) },
    customPathways: Array.isArray(raw.customPathways) ? raw.customPathways : [],
    customTiles: Array.isArray(raw.customTiles) ? raw.customTiles : [],
    customCards: Array.isArray(raw.customCards) ? raw.customCards : [],
    customTools: Array.isArray(raw.customTools) ? raw.customTools : [],
    pausedSession: raw.pausedSession || null
  };
}

export async function loadAppState() {
  const db = await openDB();
  if (db) {
    try {
      const val = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get('app_state');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      if (val) return deepMergeDefault(val);
    } catch {
      // fallback
    }
  }
  try {
    const ls = localStorage.getItem(FALLBACK_KEY);
    if (ls) return deepMergeDefault(JSON.parse(ls));
  } catch {
    // ignore
  }
  return structuredClone(DEFAULT_STATE);
}

export async function saveAppState(state) {
  const db = await openDB();
  if (db) {
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(state, 'app_state');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      return;
    } catch {
      // fallback
    }
  }
  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordStudyActivity(state, { shieldsDelta = 0, secondsDelta = 0, crown = null }) {
  const today = getTodayKey();
  if (!state.stats.dailyLog[today]) {
    state.stats.dailyLog[today] = { shields: 0, seconds: 0, stamped: false, crown: null };
  }
  const entry = state.stats.dailyLog[today];
  entry.shields += shieldsDelta;
  entry.seconds += secondsDelta;
  if (entry.shields >= 3 || entry.seconds >= 60) {
    entry.stamped = true;
  }
  if (crown) {
    if (crown === 'diamond') {
      state.stats.diamondCrowns += 1;
      entry.crown = 'diamond';
    } else if (crown === 'gold') {
      state.stats.goldCrowns += 1;
      if (entry.crown !== 'diamond') entry.crown = 'gold';
    }
  }

  state.stats.totalSeconds += secondsDelta;
  if (entry.shields > state.stats.mostShieldsInDay) state.stats.mostShieldsInDay = entry.shields;
  if (entry.seconds > state.stats.mostSecondsInDay) state.stats.mostSecondsInDay = entry.seconds;

  const streak = computeCurrentStreak(state.stats.dailyLog);
  state.stats.currentStreak = streak;
  if (streak > state.stats.bestStreak) state.stats.bestStreak = streak;
}

function computeCurrentStreak(dailyLog) {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 3650; i++) {
    const key = getTodayKey(cursor);
    const log = dailyLog[key];
    if (log && log.stamped) streak++;
    else if (i === 0) { /* ignore today */ }
    else break;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs > 0) return `${hrs}h ${remMins}m`;
  return `${Math.max(0, mins)}m`;
}

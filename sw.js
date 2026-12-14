const CACHE_NAME = 'klinika-v2.0.1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './assets/icon-192.svg',
  './assets/icon-512.svg',
  './assets/clinical/ecg_stemi_clean.jpg',
  './assets/clinical/ecg_stemi_annotated.jpg',
  './assets/clinical/ecg_afib.jpg',
  './assets/clinical/ecg_hyperkalemia.jpg',
  './assets/clinical/cxr_chf_annotated.jpg',
  './assets/clinical/cxr_pneumothorax.jpg',
  './assets/clinical/cxr_pneumonia.jpg',
  './assets/clinical/clin_erysipelas.jpg',
  './assets/clinical/clin_tonsillitis.jpg',
  './js/app.js',
  './js/core/fsrs.js',
  './js/core/storage.js',
  './js/core/sound.js',
  './js/figures/clinicalFigures.js',
  './js/data/continents.js',
  './js/data/drugGlossary.js',
  './js/data/module_acs.js',
  './js/data/module_dyspnoe.js',
  './js/data/module_elektrolyte.js',
  './js/data/module_antibiotika.js',
  './js/data/module_allgemeinmed.js',
  './js/data/module_stubs.js',
  './js/data/clinicalTools.js',
  './js/views/mapView.js',
  './js/views/pathwayDrawer.js',
  './js/views/sessionView.js',
  './js/views/lessonReader.js',
  './js/views/knowledgeBankView.js',
  './js/views/challengeView.js',
  './js/views/studioView.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isImage = /\.(jpg|jpeg|png|webp|svg|woff2?)$/i.test(url.pathname);

  if (isImage) {
    // Cache-first for clinical images & fonts (instant offline load)
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp && resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return resp;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first with offline cache fallback for HTML/CSS/JS (so mobile edits appear immediately!)
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});

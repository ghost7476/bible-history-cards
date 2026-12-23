// Bible History, Theology & Comparative Religion Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "bible-history-cards-pwa-v20261223-4-pwa";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./bible.html",
  "./eras.html",
  "./themes.html",
  "./history.html",
  "./study.html",
  "./apocrypha.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./home.css",
  "./bible_reader.css",
  "./tts_reader.js",
  "./verse_links.js",
  "./inline_glossary.js",
  "./bible_reader.js",
  "./visuals.js",
  "./app.js",
  "./site_ux.js",
  "./home.js",
  "./data/verse_texts.js",
  "./data/glossary_db.js",
  "./data/beginner_stories.js",
  "./data/era_pre.js",
  "./data/era_exo.js",
  "./data/era_kng.js",
  "./data/era_exl.js",
  "./data/era_int.js",
  "./data/era_gos.js",
  "./data/era_act.js",
  "./data/era_chu.js",
  "./data/era_cards.js",
  "./data/theme_theology.js",
  "./data/theme_cards.js",
  "./data/visuals_overlay.js",
  "./data/maps_and_genealogy.js",
  "./data/people_atlas.js",
  "./data/theology_ot.js",
  "./data/theology_nt.js",
  "./data/theology_overlay.js",
  "./data/religion_ot.js",
  "./data/religion_nt.js",
  "./data/religion_overlay.js",
  "./data/reference_db.js",
  "./data/book_guides_ot1.js",
  "./data/book_guides_ot2.js",
  "./data/book_guides_nt.js",
  "./data/study_qa_words.js",
  "./data/study_typo_arch.js",
  "./data/apocrypha_db.js",
  "./data/history_scenes.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so fresh updates show immediately (fallback to cache when offline)
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          const cacheKey = new Request(url.origin + url.pathname);
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});

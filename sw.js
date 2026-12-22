/* Service Worker — Buku Resep Pastry & Bakery (SMKN 9 Padang) */
const SHELL_CACHE = "roti-smk9-shell-v1";
const MEDIA_CACHE = "roti-smk9-media-v1";
const ACTIVE_CACHES = [SHELL_CACHE, MEDIA_CACHE];

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./recipes.js",
  "./app.js",
  "./manifest.webmanifest",
  "./public/icons/icon-192.png",
  "./public/icons/icon-512.png",
  "./public/icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !ACTIVE_CACHES.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Never cache the large original PDF download
  if (url.pathname.toLowerCase().endsWith(".pdf")) return;

  const sameOrigin = url.origin === self.location.origin;
  const isGoogleFont =
    url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

  // 1. Page navigations: network-first with cached index.html fallback
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // 2. Images (.webp/.png in public/) & Google Fonts: cache-first
  const isMediaAsset =
    sameOrigin &&
    (url.pathname.includes("/public/images/") ||
      url.pathname.includes("/public/icons/") ||
      /\.(webp|png|svg|ico)$/i.test(url.pathname));

  if (isMediaAsset || isGoogleFont) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              cache.put(req, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // 3. Same-origin app shell files: stale-while-revalidate
  if (sameOrigin && /\.(html|css|js|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok) cache.put(req, res.clone());
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        })
      )
    );
  }
});

/* Offline support.
 * Online: always fetch the latest files from the network (so updates show immediately) and refresh the cache.
 * Offline: serve the cached copy.
 * Bump VERSION whenever the file list changes.
 */
const VERSION = "taxlocale-v4";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./css/styles.css",
  "./js/app.js", "./js/data/countries.js", "./js/data/lessons.js", "./js/data/flows.js",
  "./js/deepdives/india.js", "./js/deepdives/us.js", "./js/deepdives/canada.js", "./js/deepdives/brazil.js",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  // cache: "reload" bypasses the browser's HTTP cache so we never store stale copies
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first, falling back to cache when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});

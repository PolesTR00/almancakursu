/* tools/build.py üretir, elle değiştirme. */
const V = "almanca-f6ea4f81a6", FILES = ["index.html", "manifest.webmanifest", "courses/a11/m1.js", "courses/a11/m2.js", "courses/a11/m3.js", "courses/a11/m4.js", "courses/index.js", "fonts/b400-latin-ext.woff2", "fonts/b400-latin.woff2", "fonts/b600-latin-ext.woff2", "fonts/b600-latin.woff2", "fonts/sc700-latin-ext.woff2", "fonts/sc700-latin.woff2", "icons/icon-192.png", "icons/icon-512.png", "js/core.js", "js/run.js", "js/views.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(["./", ...FILES].map(f => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("almanca-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "gec") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(r.mode === "navigate" ? "./" : r, { ignoreSearch: true })).then(m => m || fetch(r)));
});

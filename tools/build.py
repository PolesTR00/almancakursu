# index.html ve sw.js üretir: python3 tools/build.py https://site-adresi
import sys, hashlib, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; url = (sys.argv[1] if len(sys.argv) > 1 else "").rstrip("/")
(root / "index.html").write_text((root / "index.src.html").read_text("utf8").replace("@@URL@@", url), "utf8")
files = ["index.html", "manifest.webmanifest"] + sorted(str(p.relative_to(root)).replace("\\", "/") for d in ("js", "courses", "fonts", "icons") for p in (root / d).rglob("*") if p.is_file() and p.suffix != ".txt")
ver = hashlib.sha1(b"".join((root / f).read_bytes() for f in files)).hexdigest()[:10]
(root / "sw.js").write_text('''/* tools/build.py üretir, elle değiştirme. */
const V = "almanca-%s", FILES = %s;
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(["./", ...FILES].map(f => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("almanca-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "gec") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(r.mode === "navigate" ? "./" : r, { ignoreSearch: true })).then(m => m || fetch(r)));
});
''' % (ver, str(files).replace("'", '"')), "utf8")
print(ver, len(files), "dosya")

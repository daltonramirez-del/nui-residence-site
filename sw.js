// speed (17 Dec): keeps the large 3D files on the visitor's device after the first visit, so the house opens without
// downloading them again. It only ever answers for files whose address names their exact content, so a stored copy
// can never be an old version:
//   - the 3D files the app asks for with a content fingerprint (?h=..., see src/versioned.ts),
//   - model textures, named by their content (models/tex/<hash>),
//   - the app's own scripts, styles and fonts, named by their content (assets/<name>-<hash>).
// Everything else, the page itself (index.html), version-check.js, project data, media and private files, goes to the
// network exactly as without this worker, so the "always the newest version" reload keeps working.
const CACHE = "nui-files-1";
const KEEP = 700;   // about two exports' worth of files; the oldest are dropped beyond that

function immutable(u) {
  if (u.origin !== self.location.origin) return false;
  if (/\/private\//.test(u.pathname)) return false;
  return /^[0-9a-f]{12}$/.test(u.searchParams.get("h") || "")
    || /\/models\/tex\/[0-9a-f]{16,64}\.(webp|png|jpe?g|ktx2)$/.test(u.pathname)
    || (/\/assets\/[^/]+-[\w-]{8}\.(js|css|woff2?|wasm)$/.test(u.pathname) && !u.search);
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("nui-files-") && k !== CACHE).map((k) => caches.delete(k))))));

// the page lists the files it fetched before this worker was running: copy those the browser still holds in its own
// cache ("only-if-cached": nothing is downloaded again)
self.addEventListener("message", (e) => {
  const urls = (e.data && e.data.keep) || []; if (!Array.isArray(urls)) return;
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const s of urls.slice(0, 2000)) {
      let u; try { u = new URL(s); } catch { continue; }
      if (!immutable(u) || await cache.match(s, { ignoreVary: true })) continue;
      try { const res = await fetch(s, { cache: "only-if-cached", mode: "same-origin" });
        if (res.status === 200 && res.type === "basic") await cache.put(s, res); } catch { /* not in the browser cache: left for next time */ }
    }
    trim(cache);
  })());
});

let trimming = null;
function trim(cache) {
  if (trimming) return; trimming = setTimeout(async () => { trimming = null;
    const ks = await cache.keys(); for (let i = 0; i < ks.length - KEEP; i++) await cache.delete(ks[i]); }, 5000);
}

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || r.headers.has("range")) return;
  const u = new URL(r.url); if (!immutable(u)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(r, { ignoreVary: true }); if (hit) return hit;
    const res = await fetch(r);
    if (res.status === 200 && res.type === "basic") {
      const copy = res.clone();
      e.waitUntil((async () => {
        // a newer fingerprint of the same file replaces the older copy
        if (u.searchParams.has("h")) for (const k of await cache.keys()) { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) await cache.delete(k); }
        await cache.put(r, copy); trim(cache);
      })().catch(() => {}));
    }
    return res;
  })());
});

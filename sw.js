// オフライン閲覧用。一度開いたページは、通信できなくても開ける。
// 通信できるときは必ず最新を出す（D-081。以前は古い版を先に出していたため、直した版が1回遅れて届いていた）。
// 通信できないとき、4秒たっても返事がないときは、とっておいた版を出す
const CACHE = 'tw-v2';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './manifest.webmanifest']).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req.url, { cache: 'no-cache' }).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
    if (!hit) return net;
    const late = new Promise((ok) => setTimeout(() => ok(hit), 4000));
    return Promise.race([net.then((res) => (res.ok ? res : hit)).catch(() => hit), late]);
  }));
});

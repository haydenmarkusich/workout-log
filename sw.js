/* Lets the GitHub Pages copy open without a connection.
   The page itself always comes from the network first, so updates are never held back; the saved copy is only used when the network fails or takes too long. */
const C = 'workout-log-1';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon.png'])));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('workout-log-') && k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* The page sends the list of drawings, photos and sounds once it is open. */
self.addEventListener('message', e => {
  if (!Array.isArray(e.data?.cache)) return;
  e.waitUntil(caches.open(C).then(async c => {
    for (const u of e.data.cache) if (!await c.match(u)) await c.add(u).catch(() => {});
  }));
});

async function page(req, e) {
  const c = await caches.open(C);
  const net = fetch(req).then(r => {
    if (r.ok) c.put('./', r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {})); // a late answer still updates the saved copy for next time
  const slow = new Promise(ok => setTimeout(ok, 2500));
  try {
    const r = await Promise.race([net, slow]);
    if (r) return r;
  } catch {}
  return (await c.match('./')) || net;
}

async function asset(req) {
  const c = await caches.open(C), old = await c.match(req);
  const net = fetch(req).then(r => {
    if (r.status === 200 || r.type === 'opaque') c.put(req, r.clone());
    return r;
  });
  if (!old) return net;
  net.catch(() => {});
  return old;
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), mine = u.href.startsWith(self.registration.scope);
  if (r.method !== 'GET' || u.searchParams.has('check')) return;
  if (r.mode === 'navigate') { if (mine) e.respondWith(page(r, e)); return; }
  if (mine || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(asset(r));
});

// Recipe box service worker: works offline, pulls fresh copies when online.
const CACHE = 'recipe-box-v3';
const FILES = [
  './', 'index.html', 'recipes.md', 'fold-timer.webm', 'manifest.webmanifest',
  'fonts/ah-400.woff2', 'fonts/ah-700.woff2', 'fonts/ah-400i.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Network first (so recipe edits show up as soon as you're online), cache if offline or slow.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? './' : req;
    const net = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    const timeout = new Promise(r => setTimeout(r, 3500));
    try {
      const res = await Promise.race([net, timeout]);
      if (res) return res;
    } catch (err) {}
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  })());
});

// Tapping the fold alert opens the timer.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const url = new URL('./' + (e.notification.data || ''), self.registration.scope).href;
    const [win] = await self.clients.matchAll({ type: 'window' });
    if (!win) return self.clients.openWindow(url);
    await win.focus();
    return win.navigate(url).catch(() => {});
  })());
});

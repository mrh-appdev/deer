/* Little Deer Pocket SW v2.6.1 */
const CACHE_VERSION = 'koji-deer-v2.6.1';
const APP_SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/apple-touch-icon.png', './icons/favicon.ico', './icons/maskable-192.png'
];
const CDN_URLS = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/@phosphor-icons/web',
  'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.all(APP_SHELL.map((u) => cache.add(u).catch(() => {})));
      await Promise.all(CDN_URLS.map((u) => cache.add(u).catch(() => {})));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function sameOrigin(url) {
  try { return new URL(url, self.location.origin).origin === self.location.origin; } catch { return false; }
}
function isCdn(url) {
  return url.startsWith('https://cdn.tailwindcss.com') || url.startsWith('https://unpkg.com/') || url.startsWith('https://cdn.jsdelivr.net/');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = req.url;
  if (sameOrigin(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.ok) {
            const c = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, c));
          }
          return res;
        }).catch(() => cached);
        if (req.mode === 'navigate' || req.destination === 'document') {
          return cached || net || caches.match('./index.html');
        }
        return cached || net;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  if (isCdn(url)) {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const c = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, c));
        }
        return res;
      }).catch(() => caches.match(req))
    );
  }
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

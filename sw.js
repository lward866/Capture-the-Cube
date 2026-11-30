// Capture the Cube service worker.
// Keeps the game on the device so it opens and plays with no signal.
// VERSION changes whenever the game or its icons change, so phones pick up a new build the next time they're online.
const VERSION = 'ctc-4d201c50848f';
const FONTS = 'ctc-fonts';
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ctc-') && k !== VERSION && k !== FONTS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Pages: try the network for a fresh copy, but don't wait more than 3 seconds on a weak signal; fall back to the saved game.
function page(req) {
  return caches.open(VERSION).then(cache => {
    const saved = () => cache.match(req, {ignoreSearch: true}).then(r => r || cache.match('./')).then(r => r || cache.match('index.html'));
    const net = fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    });
    net.catch(() => {});
    const slow = new Promise(ok => setTimeout(ok, 3000)).then(saved);
    return Promise.race([net, slow.then(r => r || net)]).then(r => r || saved()).catch(() => saved().then(r => r || Response.error()));
  });
}

// The game's own files: the saved copy first, then the network (and save what comes back).
function own(req) {
  return caches.open(VERSION).then(cache => cache.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(res => {
    if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  })));
}

// Google Fonts: use the saved copy at once and refresh it in the background. With no copy and no signal, the page falls back to system fonts.
function font(req) {
  return caches.open(FONTS).then(cache => cache.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  }));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
    e.respondWith(req.mode === 'navigate' ? page(req) : own(req));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(font(req));
  }
});

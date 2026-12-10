/*
  Saphal PS5 service worker.

  Two jobs. Make the app open instantly, from cache, with no network wait.
  And never serve a stale app without telling anybody: the version panel
  compares what is running against version.json on the server, and the
  Update now button tells this worker to step aside.

  Deliberately simple. Runtime caching only, no build time manifest, so a
  new deploy cannot leave a half updated cache behind.
*/

const VERSION = 'saphal-ps5-v1';
const SHELL = `${VERSION}-shell`;
const ASSETS = `${VERSION}-assets`;
const KEEP = [SHELL, ASSETS];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL).then((cache) => cache.addAll(['./', './index.html']).catch(() => undefined)),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => !KEEP.includes(n)).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function isVersionCheck(url) {
  return url.pathname.endsWith('/version.json');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // The version check must always hit the network, or it can never find an update.
  if (isVersionCheck(url)) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() => new Response('{}', { headers: { 'content-type': 'application/json' } })));
    return;
  }

  // Navigations: cached shell first so the app opens instantly, refreshed behind.
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        const cached = await cache.match('./index.html');
        const network = fetch(req)
          .then((res) => {
            if (res.ok) cache.put('./index.html', res.clone());
            return res;
          })
          .catch(() => undefined);
        return cached || (await network) || new Response('Offline', { status: 503 });
      })(),
    );
    return;
  }

  // Everything else: serve from cache, refresh in the background.
  event.respondWith(
    (async () => {
      const cache = await caches.open(ASSETS);
      const cached = await cache.match(req);
      const network = fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') cache.put(req, res.clone());
          return res;
        })
        .catch(() => undefined);
      return cached || (await network) || new Response('', { status: 504 });
    })(),
  );
});

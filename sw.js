/*
  Saphal PS5 service worker.

  Two jobs. Make the app open instantly, from cache, with no network wait.
  And never serve a stale app without telling anybody: the version panel
  compares what is running against version.json on the server, and the
  Update now button tells this worker to step aside.

  Deliberately simple. Runtime caching only, no build time manifest, so a
  new deploy cannot leave a half updated cache behind.
*/

/*
  The build rewrites this name to carry the release number, so each release
  caches under a name of its own and the activate step above clears the rest.
  On localhost it keeps the name below, which is harmless: the app does not
  register a worker there at all.
*/
const VERSION = 'saphal-ps5-0.3.2';
const SHELL = `${VERSION}-shell`;
const ASSETS = `${VERSION}-assets`;
const KEEP = [SHELL, ASSETS];

/*
  How long a navigation waits for a fresh index before falling back to the
  cached one. Long enough for a normal connection to win, short enough that
  a dead one is not noticeable.
*/
const NAVIGATE_TIMEOUT_MS = 1500;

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

  /*
    Navigations: the newest index we can get quickly, falling back to the
    cached one.

    This used to serve the cached index first and refresh behind it, which
    opened instantly and was wrong. The index names the page files by a hash
    of their contents, a deploy renames them, and a stale index therefore
    asks for files that are no longer on the server. The first page you
    opened that you had not visited before the deploy came up blank.

    So the network gets a short head start instead. On a working connection
    that is a few hundred milliseconds for one small file and the app is
    correct; on a slow or dead one the cached index still arrives on time
    and the app still opens with no connection at all.
  */
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        const fresh = fetch(req)
          .then((res) => {
            if (res.ok) cache.put('./index.html', res.clone());
            return res.ok ? res : undefined;
          })
          .catch(() => undefined);
        const timeout = new Promise((resolve) => setTimeout(resolve, NAVIGATE_TIMEOUT_MS));
        const winner = await Promise.race([fresh, timeout]);
        if (winner) return winner;
        const cached = await cache.match('./index.html');
        return cached || (await fresh) || new Response('Offline', { status: 503 });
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

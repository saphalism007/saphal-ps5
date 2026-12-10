/*
  Loading a page whose file is no longer on the server.

  Every page after the first few is a separate file named with a hash of
  its contents, so a deploy gives each changed page a new name and removes
  the old one. The service worker meanwhile is still serving the index it
  cached, and that index asks for the old names. Open a page you had not
  visited before the deploy and the browser asks for a file that is gone:
  the import rejects, React renders nothing, and you get a blank screen
  with no way back except clearing the site data.

  That is a stale cache, and the cure for a stale cache is to throw it
  away and start again. Once only. If the page still will not load after
  a fresh start then the file is genuinely missing, and reloading a second
  time would spin forever.
*/

const RETRY_KEY = 'saphal-ps5.chunk-retry';

export function page<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    load()
      .then((mod) => {
        // It loaded, so whatever went wrong before is behind us.
        try {
          sessionStorage.removeItem(RETRY_KEY);
        } catch {
          /* private browsing, nothing to clear */
        }
        return mod;
      })
      .catch(async (err: unknown) => {
        let tried = true;
        try {
          tried = sessionStorage.getItem(RETRY_KEY) !== null;
          if (!tried) sessionStorage.setItem(RETRY_KEY, '1');
        } catch {
          /* no sessionStorage, so treat it as already tried and fail honestly */
        }
        if (tried) throw err;

        if ('caches' in globalThis) {
          const names = await caches.keys();
          await Promise.all(names.map((n) => caches.delete(n)));
        }
        location.reload();
        // The reload takes over, so this promise is never meant to settle.
        return new Promise<T>(() => {});
      });
}

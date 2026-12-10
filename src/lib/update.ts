import { useSyncExternalStore } from 'react';

/*
  Version reconciliation.

  Running version  the one compiled into this bundle, __APP_VERSION__.
  Published version  whatever version.json on the server says right now.

  If they agree, the app is current. If they do not, a newer build is sitting
  on the server and the page is holding an old one, almost always because a
  service worker served it from cache. Update now clears that: it tells the
  waiting worker to take over, then reloads.

  Everything here fails quietly. The app works offline, and a failed check
  must never be mistaken for being out of date.
*/

export type UpdateState = {
  running: string;
  builtAt: string;
  /** The commit this bundle was built from, and its one line message. */
  commit: string;
  note: string;
  published: string | null;
  publishedAt: string | null;
  publishedCommit: string | null;
  publishedNote: string | null;
  status: 'unknown' | 'checking' | 'current' | 'outdated' | 'offline';
  checkedAt: string | null;
  /** True once the service worker has a new build staged and waiting. */
  ready: boolean;
  installed: boolean;
  /** True while an update is being applied by itself, so the page can say so. */
  applying: boolean;
};

let state: UpdateState = {
  running: __APP_VERSION__,
  builtAt: __BUILT_AT__,
  commit: __COMMIT__,
  note: __NOTE__,
  published: null,
  publishedAt: null,
  publishedCommit: null,
  publishedNote: null,
  status: 'unknown',
  checkedAt: null,
  ready: false,
  installed: false,
  applying: false,
};

const listeners = new Set<() => void>();

function set(patch: Partial<UpdateState>) {
  state = { ...state, ...patch };
  for (const l of listeners) l();
}

export function useUpdate(): UpdateState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => state,
  );
}

function versionUrl(): string {
  // Relative to the document, so it works from disk, a LAN address or a project page.
  return new URL('version.json', document.baseURI).href;
}

export async function checkForUpdate(): Promise<UpdateState> {
  set({ status: 'checking' });
  try {
    const res = await fetch(`${versionUrl()}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as {
      version?: string;
      builtAt?: string;
      commit?: string;
      note?: string;
    };
    const published = data.version ?? null;
    const behind = Boolean(published && published !== state.running);
    set({
      published,
      publishedAt: data.builtAt ?? null,
      publishedCommit: data.commit ?? null,
      publishedNote: data.note ?? null,
      checkedAt: new Date().toISOString(),
      status: behind ? 'outdated' : 'current',
    });
    if (registration) void registration.update();
    if (behind) applyWhenItWillNotInterrupt(published as string);
  } catch {
    set({ status: 'offline', checkedAt: new Date().toISOString() });
  }
  return state;
}

let registration: ServiceWorkerRegistration | null = null;

/*
  Applying an update without being asked.

  A change made for the owner should reach the app on its own: having to
  notice a banner and press a button is the sort of chore that leaves a
  device two releases behind. The route lives in the address bar and
  progress lives in local storage, so a reload costs nothing and puts you
  back where you were.

  Two things it will not do. It will not pull the page out from under
  somebody in the middle of typing, so if a text box has the focus it waits
  for them to finish. And it will not try the same release twice, so a
  version.json that disagrees with the files beside it cannot start a loop
  of reloads.
*/
let applied: string | null = null;

function isTyping(): boolean {
  const el = document.activeElement as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
}

function applyWhenItWillNotInterrupt(version: string) {
  if (applied === version) return;
  applied = version;

  const go = () => {
    set({ applying: true });
    void updateNow();
  };

  if (!isTyping()) {
    // A moment's grace so the page can say what is happening.
    window.setTimeout(go, 600);
    return;
  }
  set({ ready: true });
  const onDone = () => {
    document.removeEventListener('focusout', onDone);
    window.setTimeout(() => {
      if (!isTyping()) go();
      else document.addEventListener('focusout', onDone, { once: true });
    }, 400);
  };
  document.addEventListener('focusout', onDone, { once: true });
}

/** Applies a staged update, or failing that forces a clean reload. */
export async function updateNow() {
  try {
    if (registration?.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      // The controllerchange handler reloads. This is the backstop.
      window.setTimeout(() => window.location.reload(), 1200);
      return;
    }
    if (registration) await registration.update();
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map((n) => caches.delete(n)));
    }
  } catch {
    // Fall through to the reload, which is the thing that actually matters.
  }
  window.location.reload();
}

/*
  Watches for a new release, on its own.

  This is deliberately not part of registering the worker. The two are
  different jobs, and tying them together once meant the check never ran
  anywhere the worker is skipped, this machine included, which is exactly
  where it is hardest to notice that it is not running.

  Checks on open, every minute the app stays open, and every time the app
  comes back to the front. Coming back to the front is the one that counts:
  a change published while the app sat in the background is already in place
  by the time it is looked at again.
*/
export function watchForUpdates() {
  void checkForUpdate();
  window.setInterval(() => void checkForUpdate(), 60 * 1000);

  const onBack = () => {
    if (document.visibilityState === 'visible') void checkForUpdate();
  };
  document.addEventListener('visibilitychange', onBack);
  window.addEventListener('focus', onBack);
  window.addEventListener('online', onBack);
  window.addEventListener('pageshow', onBack);
}

/*
  Registers the worker and watches for a new one.

  Skipped on localhost so a dev session never serves a cached bundle, which
  is the classic way to spend an hour debugging a change that did land.
*/
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const host = window.location.hostname;
  const isDev = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || import.meta.env.DEV;
  if (isDev) return;

  window.addEventListener('load', () => {
    const url = new URL('sw.js', document.baseURI).href;
    navigator.serviceWorker
      .register(url, { scope: new URL('./', document.baseURI).href })
      .then((reg) => {
        registration = reg;
        set({ installed: true, ready: Boolean(reg.waiting) });

        reg.addEventListener('updatefound', () => {
          const next = reg.installing;
          if (!next) return;
          next.addEventListener('statechange', () => {
            if (next.state === 'installed' && navigator.serviceWorker.controller) {
              set({ ready: true, status: 'outdated' });
            }
          });
        });

        void checkForUpdate();
      })
      .catch(() => {
        // No worker means no offline start. The app still works.
      });

    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  });
}

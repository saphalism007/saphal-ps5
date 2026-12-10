import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react';

/*
  A hash router. The whole app is static files, so hash routes work from disk,
  from a LAN address and from GitHub Pages with no server rewrites.
*/

const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function readHash(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw.length === 0 ? '/' : raw;
}

let current = typeof window === 'undefined' ? '/' : readHash();

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    current = readHash();
    emit();
  });
}

function getSnapshot() {
  return current;
}

export function navigate(to: string, opts?: { replace?: boolean }) {
  const next = to.startsWith('/') ? to : `/${to}`;
  if (next === current) return;
  if (opts?.replace) {
    window.location.replace(`#${next}`);
  } else {
    window.location.hash = next;
  }
  current = next;
  emit();
}

export type Route = {
  /** Path without the query, for example '/fc27/passing'. */
  path: string;
  /** Path split on '/', empty strings removed. */
  parts: string[];
  /** Everything after '?', parsed. */
  query: URLSearchParams;
};

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getSnapshot, () => '/');
  return useMemo(() => {
    const [path = '/', qs = ''] = hash.split('?');
    return {
      path,
      parts: path.split('/').filter(Boolean),
      query: new URLSearchParams(qs),
    };
  }, [hash]);
}

/** Scrolls to the top whenever the path changes, the way a page load would. */
export function useScrollReset(path: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [path]);
}

type LinkProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
  'aria-label'?: string;
  onNavigate?: () => void;
};

export function Link({ to, children, className, onNavigate, ...rest }: LinkProps) {
  const onClick = useCallback(
    (e: React.MouseEvent) => {
      // Let the browser handle modified clicks so new tabs still work.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      navigate(to);
      onNavigate?.();
    },
    [to, onNavigate],
  );
  return (
    <a href={`#${to}`} onClick={onClick} className={className} {...rest}>
      {children}
    </a>
  );
}

import { actions, read } from './store';

/*
  Light, dark, or follow the system.

  The choice is written to data-theme on the document element before React
  mounts, in a small script in index.html, so the first paint is already the
  right colour. This module keeps it in step after that.
*/

export type ThemeChoice = 'dark' | 'light' | 'system';

export const THEME_KEY = 'theme';

export function systemPrefersLight(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches;
}

export function resolveTheme(choice: ThemeChoice): 'dark' | 'light' {
  if (choice === 'system') return systemPrefersLight() ? 'light' : 'dark';
  return choice;
}

export function currentChoice(): ThemeChoice {
  const v = read().prefs[THEME_KEY];
  return v === 'light' || v === 'system' ? v : v === 'dark' ? 'dark' : 'dark';
}

export function applyTheme(choice: ThemeChoice) {
  const resolved = resolveTheme(choice);
  const root = document.documentElement;
  if (resolved === 'light') root.setAttribute('data-theme', 'light');
  else root.removeAttribute('data-theme');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', resolved === 'light' ? '#f7f9fc' : '#06080c');
}

export function setTheme(choice: ThemeChoice) {
  actions.setPref(THEME_KEY, choice);
  applyTheme(choice);
}

/** Keeps a system choice honest when the Mac switches at sunset. */
export function watchSystemTheme() {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const onChange = () => {
    if (currentChoice() === 'system') applyTheme('system');
  };
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

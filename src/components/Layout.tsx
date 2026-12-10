import { useEffect, useRef, useState } from 'react';
import {
  Bookmark, ChevronRight, Download, FileText, Gamepad2, Home, Laptop, Library, Menu, Monitor, Moon,
  Search, SlidersHorizontal, Sun, TrendingUp, Zap,
} from 'lucide-react';
import { GAMES, FC27_SECTIONS } from '../content/games';
import { icon as resolveIcon } from '../lib/icons';
import { Link, navigate, useRoute } from '../lib/router';
import { useSaved } from '../lib/store';
import { cx } from './ui';
import Logo from './Logo';
import { currentChoice, setTheme, type ThemeChoice } from '../lib/theme';
import { useUpdate } from '../lib/update';
import { Link as RouterLink } from '../lib/router';

/*
  The shell: a fixed sidebar on a wide screen, a sheet on a narrow one,
  and a top bar carrying the global search. The accent colour follows the
  game you are looking at, through data-game on the document element.
*/

const GAME_ACCENTS: Record<string, string> = { fc27: 'fc27', gta6: 'gta6', mw4: 'mw4' };

function useGameTheme(parts: string[]) {
  const first = parts[0] ?? '';
  useEffect(() => {
    const game = GAME_ACCENTS[first];
    if (game) document.documentElement.setAttribute('data-game', game);
    else document.documentElement.removeAttribute('data-game');
  }, [first]);
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const route = useRoute();
  const [sheet, setSheet] = useState(false);
  useGameTheme(route.parts);

  useEffect(() => {
    setSheet(false);
  }, [route.path]);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <Sidebar className="hidden lg:block" />

      {sheet && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSheet(false)}
            className="absolute inset-0 bg-[#04060a]/80"
          />
          <div className="animate-sheet absolute inset-y-0 left-0 w-[17rem] max-w-[82vw] overflow-y-auto border-r border-line/10 bg-surface">
            <Sidebar onNavigate={() => setSheet(false)} />
          </div>
        </div>
      )}

      <div className="min-w-0">
        <UpdateBar />
        <TopBar onMenu={() => setSheet(true)} />
        <main className="mx-auto w-full max-w-[82rem] px-5 pb-24 pt-7 sm:px-7 lg:px-10 lg:pt-10">{children}</main>
        <footer className="pad-safe-b mx-auto w-full max-w-[82rem] border-t border-line/8 px-5 py-7 sm:px-7 lg:px-10">
          <p className="text-[0.76rem] leading-relaxed text-faint">
            Saphal PS5, built for one PlayStation 5 and one player. Controls are checked against official
            sources where they exist and labelled where they are not.{' '}
            <Link to="/sources" className="link">
              Every source is listed
            </Link>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- top bar */

function TopBar({ onMenu }: { onMenu: () => void }) {
  const route = useRoute();
  const [term, setTerm] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        input.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (route.parts[0] !== 'search') setTerm('');
  }, [route.path]);

  return (
    <div className="pad-safe-t sticky top-0 z-30 border-b border-line/8 bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[82rem] items-center gap-3 px-5 py-3 sm:px-7 lg:px-10">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation"
          className="rounded-lg border border-line/14 p-2 text-muted transition-colors hover:text-ink lg:hidden"
        >
          <Menu size={17} />
        </button>

        <form
          className="relative min-w-0 flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            const q = term.trim();
            if (q.length > 0) navigate(`/search?q=${encodeURIComponent(q)}`);
          }}
        >
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            ref={input}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            type="search"
            placeholder="Ask anything: how do I perform a finesse shot?"
            aria-label="Search every tutorial and control"
            className="w-full rounded-xl border border-line/12 bg-sunken/70 py-2.5 pl-9 pr-16 text-[0.88rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line/14 px-1.5 py-0.5 text-[0.66rem] text-faint sm:block">
            /
          </kbd>
        </form>

        <Link
          to="/quick"
          className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-line/12 px-3 py-2.5 text-[0.82rem] font-medium text-muted transition-colors hover:border-accent/30 hover:text-ink sm:inline-flex"
        >
          <Zap size={14} /> Quick controls
        </Link>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- sidebar */

function Sidebar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const route = useRoute();
  const saved = useSaved();
  const [open, setOpen] = useState<string | null>(route.parts[0] === 'fc27' ? 'fc27' : null);

  useEffect(() => {
    if (route.parts[0] === 'fc27') setOpen('fc27');
  }, [route.path]);

  const here = (path: string) => route.path === path;
  const within = (prefix: string) => route.path === prefix || route.path.startsWith(`${prefix}/`);

  return (
    <aside className={cx('lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:border-line/8', className)}>
      <div className="flex h-full flex-col px-4 py-5">
        <Link to="/" onNavigate={onNavigate} className="mb-6 flex items-center gap-2.5 px-2">
          <Logo size={36} className="shrink-0 rounded-[0.6rem]" />
          <span className="min-w-0">
            <span className="block font-display text-[0.98rem] font-semibold leading-tight text-ink">Saphal PS5</span>
            <span className="block text-[0.68rem] uppercase tracking-[0.14em] text-faint">Command centre</span>
          </span>
        </Link>

        <nav className="flex-1 space-y-6">
          <div className="space-y-0.5">
            <NavItem to="/" label="Dashboard" Icon={Home} active={here('/')} onNavigate={onNavigate} />
            <NavItem to="/search" label="Search" Icon={Search} active={within('/search')} onNavigate={onNavigate} />
            <NavItem to="/quick" label="Quick controls" Icon={Zap} active={within('/quick')} onNavigate={onNavigate} />
          </div>

          <div>
            <p className="label mb-2 px-3">Games</p>
            <div className="space-y-0.5">
              {GAMES.map((game) =>
                game.id === 'fc27' ? (
                  <div key={game.id}>
                    <button
                      type="button"
                      onClick={() => setOpen((v) => (v === 'fc27' ? null : 'fc27'))}
                      aria-expanded={open === 'fc27'}
                      className={cx(
                        'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[0.86rem] font-medium transition-colors',
                        within('/fc27') ? 'bg-accent/12 text-ink' : 'text-muted hover:bg-line/[0.05] hover:text-ink',
                      )}
                    >
                      <Gamepad2 size={15} className={within('/fc27') ? 'text-accent' : undefined} />
                      <span className="min-w-0 flex-1 leading-snug">{game.shortTitle}</span>
                      <ChevronRight
                        size={14}
                        className={cx('shrink-0 text-faint transition-transform', open === 'fc27' && 'rotate-90')}
                      />
                    </button>
                    {open === 'fc27' && (
                      <div className="mt-0.5 space-y-0.5 border-l border-line/10 pl-3 ml-4">
                        {FC27_SECTIONS.map((s) => {
                          const Icon = resolveIcon(s.icon);
                          const path = `/fc27/${s.id}`;
                          return (
                            <Link
                              key={s.id}
                              to={path}
                              onNavigate={onNavigate}
                              className={cx(
                                'flex items-center gap-2 rounded-lg px-2.5 py-[0.42rem] text-[0.81rem] transition-colors',
                                here(path) ? 'bg-accent/10 text-accent' : 'text-muted hover:bg-line/[0.05] hover:text-ink',
                              )}
                            >
                              <Icon size={13} className="shrink-0" />
                              <span className="leading-snug">{s.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavItem
                    key={game.id}
                    to={`/${game.id}`}
                    label={game.shortTitle}
                    Icon={Gamepad2}
                    active={within(`/${game.id}`)}
                    onNavigate={onNavigate}
                  />
                ),
              )}
            </div>
          </div>

          <div>
            <p className="label mb-2 px-3">Mine</p>
            <div className="space-y-0.5">
              <NavItem
                to="/saved"
                label="Saved"
                Icon={Bookmark}
                active={within('/saved')}
                badge={saved.favourites.length || undefined}
                onNavigate={onNavigate}
              />
              <NavItem to="/progress" label="Progress" Icon={TrendingUp} active={within('/progress')} onNavigate={onNavigate} />
              <NavItem to="/setup" label="My setup" Icon={Monitor} active={within('/setup')} onNavigate={onNavigate} />
            </div>
          </div>

          <div>
            <p className="label mb-2 px-3">Everything else</p>
            <div className="space-y-0.5">
              <NavItem to="/settings" label="Settings to use" Icon={SlidersHorizontal} active={within('/settings')} onNavigate={onNavigate} />
              <NavItem to="/guides" label="PS5 guides" Icon={Library} active={within('/guides')} onNavigate={onNavigate} />
              <NavItem to="/sources" label="Sources" Icon={FileText} active={within('/sources')} onNavigate={onNavigate} />
              <NavItem to="/version" label="Version" Icon={Download} active={within('/version')} onNavigate={onNavigate} />
            </div>
          </div>
        </nav>

        <div className="pad-safe-b mt-6 px-2">
          <ThemeSwitch />
          <RouterLink
            to="/version"
            onNavigate={onNavigate}
            className="mt-3 block px-1 text-[0.68rem] text-faint transition-colors hover:text-accent"
          >
            v{__APP_VERSION__}
          </RouterLink>
        </div>
      </div>
    </aside>
  );
}

function NavItem({
  to, label, Icon, active, badge, onNavigate,
}: {
  to: string;
  label: string;
  Icon: typeof Home;
  active: boolean;
  badge?: number;
  onNavigate?: () => void;
}) {
  return (
    <Link
      to={to}
      onNavigate={onNavigate}
      className={cx(
        'flex items-center gap-2.5 rounded-lg px-3 py-2 text-[0.86rem] font-medium transition-colors',
        active ? 'bg-accent/12 text-ink' : 'text-muted hover:bg-line/[0.05] hover:text-ink',
      )}
    >
      <Icon size={15} className={active ? 'text-accent' : undefined} />
      <span className="min-w-0 flex-1 leading-snug">{label}</span>
      {badge !== undefined && (
        <span className="shrink-0 rounded-full bg-line/10 px-1.5 py-0.5 text-[0.66rem] text-muted">{badge}</span>
      )}
    </Link>
  );
}


/* ------------------------------------------------------------------ theme */

const THEMES: { id: ThemeChoice; label: string; Icon: typeof Sun }[] = [
  { id: 'dark', label: 'Dark', Icon: Moon },
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'system', label: 'Auto', Icon: Laptop },
];

/*
  Three states rather than a toggle, because Auto is the one most people
  actually want on a Mac and a toggle cannot express it.
*/
function ThemeSwitch() {
  const [choice, setChoice] = useState<ThemeChoice>(() => currentChoice());

  return (
    <div className="flex gap-1 rounded-xl border border-line/12 bg-sunken/60 p-1" role="group" aria-label="Appearance">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => {
            setTheme(t.id);
            setChoice(t.id);
          }}
          aria-pressed={choice === t.id}
          title={`${t.label} appearance`}
          className={cx(
            'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.72rem] font-medium transition-colors',
            choice === t.id ? 'bg-accent/15 text-accent' : 'text-faint hover:text-ink',
          )}
        >
          <t.Icon size={13} />
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------- updates */

/** A quiet line at the top of the page when a newer build is published. */
export function UpdateBar() {
  const u = useUpdate();
  if (u.status !== 'outdated') return null;
  return (
    <RouterLink
      to="/version"
      className="flex items-center justify-center gap-2 border-b border-accent/25 bg-accent/10 px-4 py-2 text-[0.8rem] font-medium text-accent"
    >
      <Download size={13} />
      A newer version is available. Open the version page to update.
    </RouterLink>
  );
}

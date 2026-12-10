import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Gamepad2, Search as SearchIcon, Target, X } from 'lucide-react';
import type { GameId } from '../types';
import { EXAMPLE_QUESTIONS, search, type Hit, type HitKind } from '../lib/search';
import { GAMES } from '../content/games';
import { navigate, useRoute } from '../lib/router';
import { cx } from './ui';

/*
  The search bar, answering as you type.

  It used to take a phrase, wait for Enter and show a page of results. That
  is a round trip for a question like "which button jockeys", asked while a
  match is paused. Now the answer is under the box by the time the question
  is finished, the arrow keys walk it and Enter opens it.

  The full results page is still there, for a search worth reading through
  rather than acting on.
*/

const KIND_LABEL: Record<HitKind, string> = {
  move: 'Tutorials',
  button: 'Controls',
  drill: 'Drills',
};

const KIND_ICON: Record<HitKind, typeof Target> = {
  move: Target,
  button: Gamepad2,
  drill: Target,
};

type Group = { kind: HitKind; hits: Hit[] };

export default function SearchBar() {
  const route = useRoute();
  const [term, setTerm] = useState('');
  const [game, setGame] = useState<GameId | 'all'>('all');
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Leaving the search page clears the box, so it never follows you around.
  useEffect(() => {
    if (route.parts[0] !== 'search') setTerm('');
    setOpen(false);
  }, [route.path]);

  const hits = useMemo(
    () => (term.trim().length < 2 ? [] : search(term, { game, limit: 12 })),
    [term, game],
  );

  const groups: Group[] = useMemo(() => {
    const order: HitKind[] = ['move', 'button', 'drill'];
    return order
      .map((kind) => ({ kind, hits: hits.filter((h) => h.kind === kind) }))
      .filter((g) => g.hits.length > 0);
  }, [hits]);

  // The flat list the arrow keys walk, in the order the groups are drawn.
  const flat = useMemo(() => groups.flatMap((g) => g.hits), [groups]);

  useEffect(() => {
    setCursor(0);
  }, [term, game]);

  const go = useCallback((hit: Hit) => {
    setOpen(false);
    setTerm('');
    input.current?.blur();
    navigate(hit.href.replace(/^#/, ''));
  }, []);

  const seeAll = useCallback(() => {
    const q = term.trim();
    if (q.length === 0) return;
    setOpen(false);
    input.current?.blur();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }, [term]);

  // Close when the focus or a click leaves the box.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // A slash focuses the box, the way it does in a code host.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
      if (e.key === '/' && !typing) {
        e.preventDefault();
        input.current?.focus();
      }
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      input.current?.blur();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (flat.length === 0) return;
      e.preventDefault();
      setOpen(true);
      setCursor((c) => {
        const next = e.key === 'ArrowDown' ? c + 1 : c - 1;
        return (next + flat.length) % flat.length;
      });
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const hit = flat[cursor];
      if (hit) go(hit);
      else seeAll();
    }
  };

  const showPanel = open && (term.trim().length > 0 || flat.length > 0);
  let index = -1;

  return (
    <div ref={box} className="relative min-w-0 flex-1">
      <SearchIcon
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint"
      />
      <input
        ref={input}
        value={term}
        onChange={(e) => {
          setTerm(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        type="text"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls="search-results"
        aria-autocomplete="list"
        placeholder="Ask anything: how do I perform a finesse shot?"
        aria-label="Search every tutorial and control"
        className="w-full rounded-xl border border-line/12 bg-sunken/70 py-2.5 pl-9 pr-16 text-[0.88rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
      />
      {term.length > 0 ? (
        <button
          type="button"
          onClick={() => {
            setTerm('');
            input.current?.focus();
          }}
          aria-label="Clear the search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-faint transition-colors hover:text-ink"
        >
          <X size={14} />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line/14 px-1.5 py-0.5 text-[0.66rem] text-faint sm:block">
          /
        </kbd>
      )}

      {showPanel && (
        <div
          id="search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(70vh,34rem)] overflow-y-auto rounded-xl border border-line/14 bg-raised shadow-2xl"
        >
          <div className="flex flex-wrap gap-1 border-b border-line/10 p-2">
            <Chip active={game === 'all'} onClick={() => setGame('all')}>
              Everything
            </Chip>
            {GAMES.map((g) => (
              <Chip key={g.id} active={game === g.id} onClick={() => setGame(g.id)}>
                {g.shortTitle}
              </Chip>
            ))}
          </div>

          {term.trim().length < 2 ? (
            <div className="p-3">
              <p className="label mb-2">Try asking</p>
              <div className="flex flex-col gap-1">
                {EXAMPLE_QUESTIONS.slice(0, 5).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setTerm(q);
                      input.current?.focus();
                    }}
                    className="rounded-lg px-2.5 py-2 text-left text-[0.85rem] text-muted transition-colors hover:bg-line/[0.06] hover:text-ink"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : flat.length === 0 ? (
            <div className="p-5 text-center">
              <p className="text-[0.9rem] font-medium text-ink">Nothing matched</p>
              <p className="prose-body mt-1 text-[0.84rem]">
                Try the name of a button, or what you are trying to do.
              </p>
            </div>
          ) : (
            <>
              {groups.map((g) => {
                const Icon = KIND_ICON[g.kind];
                return (
                  <div key={g.kind} className="border-b border-line/8 last:border-b-0">
                    <p className="label px-3 pb-1 pt-2.5">{KIND_LABEL[g.kind]}</p>
                    {g.hits.map((hit) => {
                      index += 1;
                      const here = index === cursor;
                      const at = index;
                      return (
                        <button
                          key={hit.id}
                          type="button"
                          role="option"
                          aria-selected={here}
                          onMouseEnter={() => setCursor(at)}
                          onClick={() => go(hit)}
                          className={cx(
                            'flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors',
                            here ? 'bg-accent/10' : 'hover:bg-line/[0.05]',
                          )}
                        >
                          <Icon size={14} className="mt-0.5 shrink-0 text-accent/80" />
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.88rem] font-medium leading-snug text-ink">
                              {hit.title}
                            </span>
                            <span className="mt-0.5 block text-[0.78rem] leading-snug text-faint">
                              {hit.section}
                              {hit.input ? ` · ${hit.input}` : ''}
                            </span>
                          </span>
                          {here && <CornerDownLeft size={13} className="mt-1 shrink-0 text-faint" />}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              <button
                type="button"
                onClick={seeAll}
                className="w-full border-t border-line/10 px-3 py-2.5 text-left text-[0.83rem] font-medium text-accent transition-colors hover:bg-line/[0.05]"
              >
                See every result for “{term.trim()}”
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'rounded-lg border px-2.5 py-1 text-[0.76rem] font-medium transition-colors',
        active ? 'border-accent/40 bg-accent/12 text-ink' : 'border-line/12 text-muted hover:text-ink',
      )}
    >
      {children}
    </button>
  );
}

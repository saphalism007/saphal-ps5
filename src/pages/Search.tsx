import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock, Search as SearchIcon, X } from 'lucide-react';
import type { GameId } from '../types';
import { EXAMPLE_QUESTIONS, search, type Hit, type HitKind } from '../lib/search';
import { GAMES } from '../content/games';
import { Button, EmptyState, Kbd, PageHead, cx } from '../components/ui';
import { Link, navigate, useRoute } from '../lib/router';
import { actions, useSaved } from '../lib/store';

/*
  Brief section 8. One box that answers a question in natural language and
  comes back with the tutorial and the exact combination, across all three
  games at once.
*/

const KINDS: { id: HitKind | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'move', label: 'Tutorials' },
  { id: 'button', label: 'Buttons' },
  { id: 'drill', label: 'Drills' },
];

export default function Search() {
  const route = useRoute();
  const saved = useSaved();
  const initial = route.query.get('q') ?? '';
  const [term, setTerm] = useState(initial);
  const [game, setGame] = useState<GameId | 'all'>('all');
  const [kind, setKind] = useState<HitKind | 'all'>('all');

  useEffect(() => {
    setTerm(initial);
  }, [initial]);

  /* Remember a term only once it has settled, so typing does not fill the list. */
  useEffect(() => {
    const q = term.trim();
    if (q.length < 3) return;
    const t = window.setTimeout(() => actions.rememberSearch(q), 1200);
    return () => window.clearTimeout(t);
  }, [term]);

  const hits = useMemo(() => search(term, { game, kind }), [term, game, kind]);
  const grouped = useMemo(() => groupByGame(hits), [hits]);

  return (
    <div>
      <PageHead
        title="Search"
        lead="Ask it the way you would ask a person. Every answer comes back with the exact combination."
      />

      <div className="relative mb-5">
        <SearchIcon size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint" />
        <input
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            navigate(`/search?q=${encodeURIComponent(e.target.value)}`, { replace: true });
          }}
          type="search"
          autoFocus
          placeholder="How do I perform a finesse shot?"
          aria-label="Search every tutorial, control and drill"
          className="w-full rounded-xl2 border border-line/14 bg-sunken/70 py-4 pl-12 pr-11 text-[1rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
        />
        {term.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setTerm('');
              navigate('/search', { replace: true });
            }}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-faint transition-colors hover:text-ink"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="mb-7 flex flex-wrap gap-2">
        <div className="flex flex-wrap gap-1">
          <Chip label="All games" active={game === 'all'} onClick={() => setGame('all')} />
          {GAMES.map((g) => (
            <Chip key={g.id} label={g.shortTitle} active={game === g.id} onClick={() => setGame(g.id)} />
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {KINDS.map((k) => (
            <Chip key={k.id} label={k.label} active={kind === k.id} onClick={() => setKind(k.id)} />
          ))}
        </div>
      </div>

      {term.trim().length < 2 ? (
        <div className="space-y-8">
          <section>
            <p className="label mb-3">Try one of these</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setTerm(q);
                    navigate(`/search?q=${encodeURIComponent(q)}`, { replace: true });
                  }}
                  className="rounded-xl border border-line/12 px-3 py-2 text-left text-[0.84rem] text-muted transition-colors hover:border-accent/30 hover:text-ink"
                >
                  {q}
                </button>
              ))}
            </div>
          </section>

          {saved.recentSearches.length > 0 && (
            <section>
              <div className="mb-3 flex items-center gap-2">
                <p className="label">Recent</p>
                <Button variant="quiet" size="sm" onClick={() => actions.clearRecentSearches()}>
                  Clear
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {saved.recentSearches.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setTerm(q);
                      navigate(`/search?q=${encodeURIComponent(q)}`, { replace: true });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line/10 px-2.5 py-1.5 text-[0.8rem] text-muted transition-colors hover:border-line/25 hover:text-ink"
                  >
                    <Clock size={12} /> {q}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : hits.length === 0 ? (
        <EmptyState
          title="Nothing matches that"
          blurb="Try fewer words, or the name of the button. Searching for the thing you want to do usually works better than the name of the move."
        />
      ) : (
        <div className="space-y-9">
          <p className="text-[0.8rem] text-faint">
            {hits.length} {hits.length === 1 ? 'result' : 'results'}
          </p>
          {grouped.map(([gameId, list]) => (
            <section key={gameId} data-game={gameId}>
              <h2 className="mb-3 font-display text-[1.1rem] font-semibold">
                {GAMES.find((g) => g.id === gameId)?.shortTitle ?? gameId}
                <span className="ml-2 text-[0.8rem] font-normal text-faint">{list.length}</span>
              </h2>
              <div className="space-y-2">
                {list.map((h) => (
                  <HitRow key={h.id} hit={h} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function HitRow({ hit }: { hit: Hit }) {
  return (
    <Link
      to={hit.href.replace(/^#/, '')}
      className="group block rounded-xl border border-line/10 bg-surface p-4 transition-colors hover:border-accent/30"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-display text-[0.98rem] font-semibold text-ink">{hit.title}</p>
            <span className="text-[0.72rem] uppercase tracking-wider text-faint">{hit.section}</span>
          </div>
          <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">{hit.blurb}</p>
          <div className="mt-2.5">
            <Kbd>{hit.input}</Kbd>
          </div>
        </div>
        <ArrowRight
          size={15}
          className="mt-1 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
    </Link>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'rounded-lg border px-2.5 py-2 text-[0.8rem] font-medium transition-colors',
        active ? 'border-accent/40 bg-accent/12 text-ink' : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
      )}
    >
      {label}
    </button>
  );
}

function groupByGame(hits: Hit[]): [GameId, Hit[]][] {
  const order: GameId[] = ['fc27', 'gta6', 'mw4'];
  const map = new Map<GameId, Hit[]>();
  for (const h of hits) {
    const list = map.get(h.game) ?? [];
    list.push(h);
    map.set(h.game, list);
  }
  return order.filter((g) => map.has(g)).map((g) => [g, map.get(g) ?? []]);
}

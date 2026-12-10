import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import type { Difficulty, GameId, Move } from '../types';
import MoveCard from '../components/MoveCard';
import { Button, EmptyState, PageHead, Panel, cx } from '../components/ui';
import { useRoute } from '../lib/router';
import { useSaved } from '../lib/store';

/*
  A list of tutorials with a filter. Used by every section that is simply a
  set of moves: attacking, passing, shooting, defending, set pieces, and the
  equivalent sections in the other two games.
*/

const LEVELS: (Difficulty | 'all')[] = ['all', 'beginner', 'intermediate', 'advanced'];

export default function MoveSection({
  game,
  title,
  lead,
  eyebrow,
  moves,
  note,
  children,
  footer,
}: {
  game: GameId;
  title: string;
  lead?: string;
  eyebrow?: string;
  moves: Move[];
  /** Shown above the list, for a caveat that applies to the whole section. */
  note?: string;
  /** Extra content between the header and the list, such as a mistakes panel. */
  children?: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const route = useRoute();
  const saved = useSaved();
  const openId = route.query.get('move');
  const [level, setLevel] = useState<Difficulty | 'all'>('all');
  const [term, setTerm] = useState('');
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);

  const shown = useMemo(() => {
    const q = term.trim().toLowerCase();
    return moves.filter((m) => {
      if (level !== 'all' && m.difficulty !== level) return false;
      if (onlyUnlearned && saved.completed.includes(m.id)) return false;
      if (q.length > 0) {
        const hay = [m.title, m.summary, m.inputText, ...(m.aka ?? []), ...(m.tags ?? [])]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [moves, level, term, onlyUnlearned, saved.completed]);

  const done = moves.filter((m) => saved.completed.includes(m.id)).length;

  return (
    <div data-game={game}>
      <PageHead eyebrow={eyebrow} title={title} lead={lead} />

      {note && (
        <Panel className="mb-6 flex gap-3 p-5">
          <Info size={17} className="mt-0.5 shrink-0 text-accent" />
          <p className="prose-body text-[0.89rem]">{note}</p>
        </Panel>
      )}

      {children}

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[11rem] flex-1 sm:max-w-xs">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            type="search"
            placeholder="Filter this section"
            aria-label={`Filter ${title}`}
            className="w-full rounded-lg border border-line/12 bg-sunken/70 py-2 pl-9 pr-3 text-[0.84rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              aria-pressed={level === l}
              className={cx(
                'rounded-lg border px-2.5 py-2 text-[0.78rem] font-medium capitalize transition-colors',
                level === l
                  ? 'border-accent/40 bg-accent/12 text-ink'
                  : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
              )}
            >
              {l}
            </button>
          ))}
        </div>

        <Button
          variant={onlyUnlearned ? 'solid' : 'ghost'}
          size="sm"
          onClick={() => setOnlyUnlearned((v) => !v)}
          aria-pressed={onlyUnlearned}
        >
          Still to learn
        </Button>

        <span className="ml-auto text-[0.78rem] text-faint">
          {done} of {moves.length} learned
        </span>
      </div>

      {shown.length === 0 ? (
        <EmptyState
          title="Nothing matches that filter"
          blurb="Clear the filter or pick a different difficulty."
          action={
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setTerm('');
                setLevel('all');
                setOnlyUnlearned(false);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {shown.map((m) => (
            <MoveCard key={m.id} move={m} defaultOpen={m.id === openId} />
          ))}
        </div>
      )}

      {footer}
    </div>
  );
}

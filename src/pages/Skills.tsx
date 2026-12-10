import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import type { SkillStars } from '../types';
import { MISSING_MOVES, SKILLS, skillsByStar } from '../content/fc27';
import MoveCard from '../components/MoveCard';
import { Button, EmptyState, PageHead, Panel, Stars, cx } from '../components/ui';
import { useRoute } from '../lib/router';
import { useSaved } from '../lib/store';

/*
  Brief section 4F. Grouped by star requirement, because that is the thing
  that decides whether you can use a move at all.
*/

const STARS: SkillStars[] = [1, 2, 3, 4, 5];

export default function Skills() {
  const route = useRoute();
  const saved = useSaved();
  const openId = route.query.get('move');
  const [star, setStar] = useState<SkillStars | 'all'>('all');
  const [term, setTerm] = useState('');
  const [motion, setMotion] = useState<'all' | 'standing' | 'running'>('all');

  const grouped = useMemo(() => skillsByStar(), []);

  const shown = useMemo(() => {
    const q = term.trim().toLowerCase();
    return SKILLS.filter((m) => {
      if (star !== 'all' && m.stars !== star) return false;
      if (motion !== 'all' && m.motion !== motion && m.motion !== 'both') return false;
      if (q.length > 0) {
        const hay = [m.title, m.summary, m.inputText, ...(m.aka ?? [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [star, term, motion]);

  const done = SKILLS.filter((m) => saved.completed.includes(m.id)).length;

  return (
    <div>
      <PageHead
        eyebrow="EA Sports FC 27"
        title="Skill moves academy"
        lead="Every skill move in the game, grouped by the star rating your player needs. Each one plays the stick sequence step by step on the controller."
      />

      <Panel className="mb-7 flex gap-3 p-5">
        <Info size={17} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="prose-body text-[0.89rem]">
            A move is only available if your player has at least that many skill stars. EA does not publish a
            skill move table, so every entry here is cross checked against specialist references rather than
            an official source, and labelled that way.
          </p>
        </div>
      </Panel>

      {/* ------------------------------------------- requested but not present */}
      {MISSING_MOVES.length > 0 && (
        <Panel className="mb-7 border-warn/20 p-5">
          <p className="label mb-3 text-warn">Moves that are not in FC 27</p>
          <ul className="space-y-3">
            {MISSING_MOVES.map((m) => (
              <li key={m.name}>
                <p className="text-[0.9rem] font-medium text-ink">{m.name}</p>
                <p className="prose-body mt-1 text-[0.86rem]">{m.note}</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {/* ----------------------------------------------------------- filters */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[13rem] flex-1 sm:max-w-xs">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            type="search"
            placeholder="Find a move by name"
            aria-label="Find a skill move"
            className="w-full rounded-lg border border-line/12 bg-sunken/70 py-2 pl-9 pr-3 text-[0.84rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          <StarChip label="All" active={star === 'all'} onClick={() => setStar('all')} />
          {STARS.map((s) => (
            <StarChip
              key={s}
              label={`${s}`}
              count={grouped[s].length}
              active={star === s}
              onClick={() => setStar(s)}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          {(['all', 'standing', 'running'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMotion(m)}
              aria-pressed={motion === m}
              className={cx(
                'rounded-lg border px-2.5 py-2 text-[0.78rem] font-medium capitalize transition-colors',
                motion === m
                  ? 'border-accent/40 bg-accent/12 text-ink'
                  : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
              )}
            >
              {m}
            </button>
          ))}
        </div>

        <span className="ml-auto text-[0.78rem] text-faint">
          {done} of {SKILLS.length} learned
        </span>
      </div>

      {/* -------------------------------------------------------------- list */}
      {shown.length === 0 ? (
        <EmptyState
          title="No move matches that"
          blurb="Try a different star rating, or clear the filters."
          action={
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setStar('all');
                setTerm('');
                setMotion('all');
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : star === 'all' && term.trim().length === 0 && motion === 'all' ? (
        <div className="space-y-10">
          {STARS.map((s) => (
            <section key={s}>
              <div className="mb-4 flex items-center gap-3">
                <Stars count={s} />
                <h2 className="font-display text-[1.2rem] font-semibold">
                  {s} star {s === 1 ? 'move' : 'moves'}
                </h2>
                <span className="text-[0.78rem] text-faint">{grouped[s].length}</span>
              </div>
              <div className="space-y-3">
                {grouped[s].map((m) => (
                  <MoveCard key={m.id} move={m} defaultOpen={m.id === openId} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {shown.map((m) => (
            <MoveCard key={m.id} move={m} defaultOpen={m.id === openId} />
          ))}
        </div>
      )}
    </div>
  );
}

function StarChip({
  label, count, active, onClick,
}: {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'rounded-lg border px-2.5 py-2 text-[0.78rem] font-medium transition-colors',
        active ? 'border-accent/40 bg-accent/12 text-ink' : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
      )}
    >
      {label}
      {count !== undefined && <span className="ml-1 text-faint">{count}</span>}
    </button>
  );
}

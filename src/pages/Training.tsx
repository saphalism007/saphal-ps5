import { useMemo, useState } from 'react';
import { CalendarCheck, Check, ChevronDown, Clock, Target } from 'lucide-react';
import type { Drill, DrillKind, GameId } from '../types';
import { MOVE_BY_ID } from '../content';
import {
  Button, DifficultyPill, Meter, PageHead, Panel, Pill, cx,
} from '../components/ui';
import { Link, useRoute } from '../lib/router';
import { actions, useSaved } from '../lib/store';
import type { LearningPath } from '../types';

/*
  Brief section 4J. A daily challenge chosen from the date so it is the same
  all day, the drills themselves, and the learning paths from beginner to
  advanced. Everything here can be ticked off, and the ticks drive the
  progress tracker.
*/

export default function Training({
  game,
  drills,
  paths,
  title = 'Practice centre',
  lead = 'Drills with a measurable target, so you can tell whether a session helped.',
  eyebrow,
}: {
  game: GameId;
  drills: Drill[];
  paths: LearningPath[];
  title?: string;
  lead?: string;
  eyebrow?: string;
}) {
  const route = useRoute();
  const saved = useSaved();
  const openDrill = route.query.get('drill');
  const [kind, setKind] = useState<DrillKind | 'all'>('all');

  const kinds = useMemo(() => {
    const set = new Set<DrillKind>(drills.map((d) => d.kind));
    return [...set];
  }, [drills]);

  const daily = useMemo(() => dailyPick(drills), [drills]);
  const shown = kind === 'all' ? drills : drills.filter((d) => d.kind === kind);
  const doneCount = drills.filter((d) => saved.drillsDone.includes(d.id)).length;

  return (
    <div>
      <PageHead
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        aside={
          <div className="w-full max-w-xs">
            <Meter value={doneCount} total={drills.length} label="Drills completed" />
          </div>
        }
      />

      {/* ------------------------------------------------- daily challenge */}
      {daily && (
        <Panel raised className="mb-8 border-accent/25 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <CalendarCheck size={16} className="text-accent" />
            <p className="label text-accent">Today</p>
          </div>
          <h2 className="mt-2 font-display text-[1.3rem] font-semibold">{daily.title}</h2>
          <p className="prose-body mt-2 max-w-2xl">{daily.goal}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Pill tone="neutral">
              <Clock size={11} className="mr-1 inline" aria-hidden /> {daily.minutes} minutes
            </Pill>
            <DifficultyPill level={daily.difficulty} />
            <Button
              variant={saved.drillsDone.includes(daily.id) ? 'solid' : 'ghost'}
              size="sm"
              onClick={() => actions.toggleDrill(daily.id)}
              aria-pressed={saved.drillsDone.includes(daily.id)}
            >
              <Check size={14} />
              {saved.drillsDone.includes(daily.id) ? 'Done today' : 'Mark done'}
            </Button>
          </div>
        </Panel>
      )}

      {/* --------------------------------------------------------- the paths */}
      {paths.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 font-display text-[1.3rem] font-semibold">Learning paths</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {paths.map((p) => (
              <PathCard key={p.id} path={p} game={game} />
            ))}
          </div>
        </section>
      )}

      {/* -------------------------------------------------------- the drills */}
      <section>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <h2 className="font-display text-[1.3rem] font-semibold">Drills</h2>
          <div className="ml-auto flex flex-wrap gap-1">
            <KindChip label="All" active={kind === 'all'} onClick={() => setKind('all')} />
            {kinds.map((k) => (
              <KindChip key={k} label={k} active={kind === k} onClick={() => setKind(k)} />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {shown.map((d) => (
            <DrillCard key={d.id} drill={d} defaultOpen={d.id === openDrill} />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ drills */

function DrillCard({ drill, defaultOpen }: { drill: Drill; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const saved = useSaved();
  const done = saved.drillsDone.includes(drill.id);

  return (
    <Panel className={cx('overflow-hidden', open && 'border-accent/25', done && !open && 'border-good/20')}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start gap-3 p-5 text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[1.02rem] font-semibold">{drill.title}</h3>
            {done && (
              <span className="inline-flex items-center gap-1 text-[0.7rem] font-medium uppercase tracking-wider text-good">
                <Check size={12} /> Done
              </span>
            )}
          </div>
          <p className="prose-body mt-1.5">{drill.goal}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Pill tone="neutral">
              <Clock size={11} className="mr-1 inline" aria-hidden /> {drill.minutes} min
            </Pill>
            <Pill tone="neutral" className="capitalize">{drill.kind}</Pill>
            <DifficultyPill level={drill.difficulty} />
          </div>
        </div>
        <ChevronDown size={17} className={cx('mt-1 shrink-0 text-faint transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="animate-rise space-y-5 border-t border-line/10 p-5">
          <div>
            <p className="label mb-1.5">Where</p>
            <p className="prose-body">{drill.where}</p>
          </div>

          <div>
            <p className="label mb-2.5">What to do</p>
            <ol className="space-y-2.5">
              {drill.steps.map((s, i) => (
                <li key={s} className="flex gap-3 text-[0.88rem] leading-relaxed text-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-line/10 text-[0.7rem] font-semibold text-ink">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-accent/18 bg-accent/[0.06] p-4">
            <p className="label mb-1.5 flex items-center gap-1.5 text-accent">
              <Target size={12} /> Target
            </p>
            <p className="prose-body text-ink/90">{drill.target}</p>
          </div>

          {drill.moveIds && drill.moveIds.length > 0 && (
            <div>
              <p className="label mb-2">Tutorials this trains</p>
              <div className="flex flex-wrap gap-1.5">
                {drill.moveIds.map((id) => {
                  const m = MOVE_BY_ID.get(id);
                  if (!m) return null;
                  return (
                    <Link
                      key={id}
                      to={`/${m.game}/${m.section}?move=${m.id}`}
                      className="rounded-lg border border-line/12 px-2.5 py-1.5 text-[0.8rem] text-muted transition-colors hover:border-accent/30 hover:text-ink"
                    >
                      {m.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <Button
            variant={done ? 'solid' : 'ghost'}
            size="sm"
            onClick={() => actions.toggleDrill(drill.id)}
            aria-pressed={done}
          >
            <Check size={14} />
            {done ? 'Completed' : 'Mark as done'}
          </Button>
        </div>
      )}
    </Panel>
  );
}

/* ------------------------------------------------------------------- paths */

function PathCard({ path, game }: { path: LearningPath; game: GameId }) {
  const saved = useSaved();
  const all = path.steps.flatMap((s) => s.moveIds);
  const done = all.filter((id) => saved.completed.includes(id)).length;

  return (
    <Panel className="p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-[1.06rem] font-semibold">{path.title}</h3>
        <DifficultyPill level={path.level} />
      </div>
      <p className="prose-body mt-1.5 text-[0.88rem]">{path.summary}</p>

      <div className="mt-4">
        <Meter value={done} total={all.length} />
      </div>

      <ol className="mt-5 space-y-3.5">
        {path.steps.map((s, i) => {
          const stepDone = s.moveIds.every((id) => saved.completed.includes(id));
          return (
            <li key={s.id} className="flex gap-3">
              <span
                className={cx(
                  'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md text-[0.7rem] font-semibold',
                  stepDone ? 'bg-good/20 text-good' : 'bg-line/10 text-ink',
                )}
              >
                {stepDone ? <Check size={12} /> : i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-[0.88rem] font-medium text-ink">{s.title}</p>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{s.blurb}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.moveIds.map((id) => {
                    const m = MOVE_BY_ID.get(id);
                    if (!m) return null;
                    return (
                      <Link
                        key={id}
                        to={`/${m.game}/${m.section}?move=${m.id}`}
                        className={cx(
                          'rounded-md border px-2 py-1 text-[0.76rem] transition-colors',
                          saved.completed.includes(id)
                            ? 'border-good/25 text-good'
                            : 'border-line/12 text-muted hover:border-accent/30 hover:text-ink',
                        )}
                      >
                        {m.title}
                      </Link>
                    );
                  })}
                  {(s.drillIds ?? []).map((id) => (
                    <Link
                      key={id}
                      to={`/${game}/${game === 'fc27' ? 'training' : 'loadouts'}?drill=${id}`}
                      className="rounded-md border border-line/12 px-2 py-1 text-[0.76rem] text-muted transition-colors hover:border-accent/30 hover:text-ink"
                    >
                      Drill
                    </Link>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}

/* ------------------------------------------------------------------ helpers */

function KindChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'rounded-lg border px-2.5 py-1.5 text-[0.78rem] font-medium capitalize transition-colors',
        active ? 'border-accent/40 bg-accent/12 text-ink' : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
      )}
    >
      {label}
    </button>
  );
}

/** The same drill for the whole day, chosen from the date rather than at random. */
function dailyPick(drills: Drill[]): Drill | undefined {
  if (drills.length === 0) return undefined;
  const now = new Date();
  const day = Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000,
  );
  return drills[day % drills.length];
}

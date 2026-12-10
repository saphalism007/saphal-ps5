import { useMemo, useState } from 'react';
import { RotateCcw, Sparkle, Star, TrendingUp } from 'lucide-react';
import type { GameId } from '../types';
import { ALL_DRILLS, ALL_MOVES, MOVE_BY_ID, TOTALS } from '../content';
import { GAMES } from '../content/games';
import { SKILLS } from '../content/fc27';
import { Button, EmptyState, Meter, PageHead, Panel, cx } from '../components/ui';
import { Link } from '../lib/router';
import { actions, useSaved } from '../lib/store';

/*
  Brief section 4J, the tracker half: total, completed, pending, skills
  mastered and overall progress, plus the same numbers per section so it is
  obvious where the gaps are.
*/

export default function ProgressPage() {
  const saved = useSaved();
  const [confirming, setConfirming] = useState(false);

  const completed = saved.completed.length;
  const drillsDone = saved.drillsDone.length;
  const totalLessons = TOTALS.lessons;
  const overall = completed + drillsDone;
  const skillsMastered = SKILLS.filter((m) => saved.completed.includes(m.id)).length;

  const perGame = useMemo(
    () =>
      GAMES.map((g) => {
        const moves = ALL_MOVES.filter((m) => m.game === g.id);
        const drills = ALL_DRILLS.filter((d) => d.game === g.id);
        return {
          game: g,
          moves: moves.length,
          movesDone: moves.filter((m) => saved.completed.includes(m.id)).length,
          drills: drills.length,
          drillsDone: drills.filter((d) => saved.drillsDone.includes(d.id)).length,
        };
      }),
    [saved.completed, saved.drillsDone],
  );

  const perSection = useMemo(() => {
    const map = new Map<string, { game: GameId; section: string; total: number; done: number }>();
    for (const m of ALL_MOVES) {
      const key = `${m.game}/${m.section}`;
      const row = map.get(key) ?? { game: m.game, section: m.section, total: 0, done: 0 };
      row.total += 1;
      if (saved.completed.includes(m.id)) row.done += 1;
      map.set(key, row);
    }
    return [...map.entries()].map(([key, row]) => ({ key, ...row }));
  }, [saved.completed]);

  const nextUp = ALL_MOVES.filter(
    (m) => !saved.completed.includes(m.id) && m.difficulty === 'beginner',
  ).slice(0, 5);

  return (
    <div>
      <PageHead
        title="Progress"
        lead="What you have marked as learned, where the gaps are, and what is worth doing next."
      />

      {/* ------------------------------------------------------------- totals */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Lessons in total" value={totalLessons} hint={`${TOTALS.moves} tutorials, ${TOTALS.drills} drills`} />
        <Stat label="Completed" value={overall} hint={`${completed} tutorials, ${drillsDone} drills`} tone="good" />
        <Stat label="Still to do" value={totalLessons - overall} hint="Across all three games" />
        <Stat
          label="Skill moves learned"
          value={skillsMastered}
          hint={`of ${SKILLS.length} in FC 27`}
          tone="accent"
        />
      </div>

      <Panel className="mb-8 p-6">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp size={17} className="text-accent" />
          <p className="font-display text-[1.05rem] font-semibold">Overall</p>
        </div>
        <Meter value={overall} total={totalLessons} label="Everything in the app" />
      </Panel>

      {/* ----------------------------------------------------------- by game */}
      <section className="mb-9">
        <h2 className="mb-4 font-display text-[1.25rem] font-semibold">By game</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {perGame.map((row) => (
            <Panel key={row.game.id} className="p-5" >
              <div data-game={row.game.id}>
                <p className="font-display text-[1.02rem] font-semibold">{row.game.shortTitle}</p>
                <div className="mt-4 space-y-4">
                  <Meter value={row.movesDone} total={row.moves} label="Tutorials" />
                  {row.drills > 0 && <Meter value={row.drillsDone} total={row.drills} label="Drills" />}
                </div>
                <Link to={`/${row.game.id}`} className="link mt-4 inline-block text-[0.82rem]">
                  Open
                </Link>
              </div>
            </Panel>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- by section */}
      <section className="mb-9">
        <h2 className="mb-4 font-display text-[1.25rem] font-semibold">By section</h2>
        <Panel className="divide-y divide-line/8 overflow-hidden">
          {perSection.map((row) => (
            <Link
              key={row.key}
              to={`/${row.game}/${row.section}`}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4 transition-colors hover:bg-line/[0.04]"
              data-game={row.game}
            >
              <span className="w-28 shrink-0 text-[0.74rem] uppercase tracking-wider text-faint">
                {GAMES.find((g) => g.id === row.game)?.shortTitle}
              </span>
              <span className="w-32 shrink-0 text-[0.88rem] font-medium capitalize text-ink">{row.section}</span>
              <span className="min-w-[10rem] flex-1">
                <Meter value={row.done} total={row.total} />
              </span>
              <span className="shrink-0 text-[0.8rem] text-muted">
                {row.done} / {row.total}
              </span>
            </Link>
          ))}
        </Panel>
      </section>

      {/* ---------------------------------------------------------- next up */}
      <section className="mb-9">
        <h2 className="mb-4 font-display text-[1.25rem] font-semibold">Worth doing next</h2>
        {nextUp.length === 0 ? (
          <EmptyState title="Every beginner tutorial is done" blurb="Move on to the intermediate and advanced sections." />
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            {nextUp.map((m) => (
              <Link
                key={m.id}
                to={`/${m.game}/${m.section}?move=${m.id}`}
                data-game={m.game}
                className="rounded-xl border border-line/10 p-4 transition-colors hover:border-accent/30"
              >
                <p className="text-[0.9rem] font-medium text-ink">{m.title}</p>
                <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">{m.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------- reset */}
      <Panel className="p-5">
        <p className="font-display text-[1rem] font-semibold">Start again</p>
        <p className="prose-body mt-1.5 text-[0.86rem]">
          Clears every completed tutorial and drill. Saved tutorials, notes and your setup fields are kept.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button
                variant="solid"
                size="sm"
                onClick={() => {
                  actions.resetProgress();
                  setConfirming(false);
                }}
              >
                Yes, clear progress
              </Button>
              <Button variant="quiet" size="sm" onClick={() => setConfirming(false)}>
                Keep it
              </Button>
            </>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
              <RotateCcw size={14} /> Clear progress
            </Button>
          )}
        </div>
      </Panel>
    </div>
  );
}

function Stat({
  label, value, hint, tone = 'neutral',
}: {
  label: string;
  value: number;
  hint?: string;
  tone?: 'neutral' | 'good' | 'accent';
}) {
  const colour = tone === 'good' ? 'text-good' : tone === 'accent' ? 'text-accent' : 'text-ink';
  return (
    <Panel className="p-5">
      <p className="label">{label}</p>
      <p className={cx('mt-2 font-display text-[2rem] font-semibold leading-none', colour)}>{value}</p>
      {hint && <p className="mt-2 text-[0.78rem] text-faint">{hint}</p>}
    </Panel>
  );
}

/* ----------------------------------------------------------- saved page too */

export function Saved() {
  const saved = useSaved();
  const favourites = saved.favourites
    .map((id) => MOVE_BY_ID.get(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div>
      <PageHead
        title="Saved"
        lead="The tutorials you starred. Useful for the two or three things you are actually working on."
      />

      {favourites.length === 0 ? (
        <EmptyState
          title="Nothing saved yet"
          blurb="The star on any tutorial puts it here. Keep it to a handful, so it stays the list of what you are working on rather than a second copy of the app."
          action={
            <Link to="/fc27/passing" className="link text-[0.86rem]">
              Start with the passing academy
            </Link>
          }
        />
      ) : (
        <div className="space-y-2">
          {favourites.map((m) => (
            <Link
              key={m.id}
              to={`/${m.game}/${m.section}?move=${m.id}`}
              data-game={m.game}
              className="group flex items-start gap-3 rounded-xl border border-line/10 bg-surface p-4 transition-colors hover:border-accent/30"
            >
              <Star size={15} className="mt-0.5 shrink-0 fill-warn text-warn" aria-hidden />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-[0.96rem] font-semibold text-ink">{m.title}</p>
                  <span className="text-[0.72rem] uppercase tracking-wider text-faint">{m.section}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[0.84rem] leading-relaxed text-muted">{m.summary}</p>
                <p className="mt-2 text-[0.8rem] text-accent">{m.inputText}</p>
              </div>
              {saved.completed.includes(m.id) && (
                <Sparkle size={14} className="mt-1 shrink-0 text-good" aria-label="Learned" />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

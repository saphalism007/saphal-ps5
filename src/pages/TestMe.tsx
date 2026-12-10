import { useCallback, useMemo, useState } from 'react';
import type { Difficulty, GameId, Move } from '../types';
import { GAMES } from '../content/games';
import { movesForGame } from '../content';
import { actions, useSaved } from '../lib/store';
import { Button, DifficultyPill, EmptyState, PageHead, Panel, Pill, cx } from '../components/ui';
import { Check, RotateCcw, X } from 'lucide-react';

/*
  Recall practice.

  Reading a control and recognising a control are not the same thing as
  remembering it with a controller in your hands. This asks for the input
  before it shows you, which is the only way to find out which ones you
  actually know.

  Everything here comes from the tutorials. Nothing is written twice.
*/

type Verdict = 'got' | 'missed';

const DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

/* A fixed shuffle for a given seed, so a reload does not reorder mid round. */
function shuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let n = seed || 1;
  const next = () => {
    n = (n * 1103515245 + 12345) % 2147483648;
    return n / 2147483648;
  };
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

export default function TestMe({ game }: { game: GameId }) {
  const meta = GAMES.find((g) => g.id === game);
  const all = useMemo(() => movesForGame(game), [game]);
  const saved = useSaved();

  const sections = useMemo(
    () => [...new Set(all.map((m) => m.section))].sort(),
    [all],
  );

  const [section, setSection] = useState<string>('all');
  const [level, setLevel] = useState<Difficulty | 'all'>('all');
  const [seed, setSeed] = useState(() => Date.now() % 100000);
  const [at, setAt] = useState(0);
  const [shown, setShown] = useState(false);
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>({});

  const deck = useMemo(() => {
    const picked = all.filter(
      (m) => (section === 'all' || m.section === section) && (level === 'all' || m.difficulty === level),
    );
    return shuffle(picked, seed);
  }, [all, section, level, seed]);

  const restart = useCallback(() => {
    setSeed(Date.now() % 100000);
    setAt(0);
    setShown(false);
    setVerdicts({});
  }, []);

  /* Changing a filter starts a new round rather than leaving you part way
     through a deck that no longer matches what is on screen. */
  const pickSection = (next: string) => {
    setSection(next);
    setAt(0);
    setShown(false);
    setVerdicts({});
  };
  const pickLevel = (next: Difficulty | 'all') => {
    setLevel(next);
    setAt(0);
    setShown(false);
    setVerdicts({});
  };

  const answer = (move: Move, verdict: Verdict) => {
    setVerdicts((v) => ({ ...v, [move.id]: verdict }));
    /* Getting one right is the same statement as marking it learned, so it
       counts on the progress page rather than only here. */
    if (verdict === 'got' && !saved.completed.includes(move.id)) {
      actions.toggleCompleted(move.id);
    }
    setShown(false);
    setAt((n) => n + 1);
  };

  const asked = Object.keys(verdicts).length;
  const got = Object.values(verdicts).filter((v) => v === 'got').length;
  const current = deck[at];
  /* One narrowing, so the question below does not have to guard every field. */
  const done = at >= deck.length || !current;

  if (!meta) return null;

  return (
    <div className="space-y-5">
      <PageHead
        eyebrow={meta.title}
        title="Test me"
        lead="The app asks for the input and you answer from memory. Recognising a control on a page is not the same as remembering it with a controller in your hands."
      />

      {/* What to be asked about. */}
      <Panel>
        <div className="space-y-3 p-4 sm:p-5">
          <div>
            <p className="label mb-2">Section</p>
            <div className="flex flex-wrap gap-1">
              <Chip on={section === 'all'} onClick={() => pickSection('all')}>
                Everything
              </Chip>
              {sections.map((s) => (
                <Chip key={s} on={section === s} onClick={() => pickSection(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-2">Difficulty</p>
            <div className="flex flex-wrap gap-1">
              <Chip on={level === 'all'} onClick={() => pickLevel('all')}>
                Any
              </Chip>
              {DIFFICULTIES.map((d) => (
                <Chip key={d} on={level === d} onClick={() => pickLevel(d)}>
                  {d}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      {deck.length === 0 ? (
        <EmptyState
          title="Nothing to ask about"
          blurb="No tutorial matches that section and difficulty together. Widen one of them."
        />
      ) : done ? (
        <Panel>
          <div className="space-y-4 p-6 text-center">
            <p className="label">Round finished</p>
            <p className="text-3xl font-semibold tracking-tight">
              {got} <span className="text-faint">of {asked}</span>
            </p>
            <p className="prose-body mx-auto max-w-md">
              {got === asked
                ? 'Every one. Pick a harder section, or a difficulty you have been avoiding.'
                : `${asked - got} to go back to. They are the ones worth practising with the controller in your hands.`}
            </p>
            <div className="flex justify-center">
              <Button variant="solid" onClick={restart}>
                <RotateCcw className="h-4 w-4" aria-hidden />
                Go again
              </Button>
            </div>
          </div>
        </Panel>
      ) : (
        <>
          {/* Where you are. */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[0.72rem] text-faint">
              Question {at + 1} of {deck.length}
            </p>
            <p className="font-mono text-[0.72rem] text-faint">
              {got} right{asked > 0 ? ` of ${asked}` : ''}
            </p>
          </div>

          <Panel>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Pill>{current.section}</Pill>
                <DifficultyPill level={current.difficulty} />
              </div>

              <div>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{current.title}</h2>
                <p className="prose-body mt-1.5">{current.summary}</p>
              </div>

              {/* The answer, once you have had a go at it. */}
              {shown ? (
                <div className="animate-rise space-y-3">
                  <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
                    <p className="label mb-1.5">The input</p>
                    <p className="font-mono text-base font-medium text-accent">{current.inputText}</p>
                  </div>
                  {current.steps.length > 1 && (
                    <ol className="space-y-1.5">
                      {current.steps.map((step, i) => (
                        <li key={i} className="flex gap-2.5 text-sm">
                          <span className="font-mono text-[0.72rem] text-faint">{i + 1}</span>
                          <span className="prose-body">{step.label}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button variant="solid" onClick={() => answer(current, 'got')}>
                      <Check className="h-4 w-4" aria-hidden />
                      I knew it
                    </Button>
                    <Button onClick={() => answer(current, 'missed')}>
                      <X className="h-4 w-4" aria-hidden />
                      Not yet
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="pt-1">
                  <Button variant="solid" onClick={() => setShown(true)}>Show the input</Button>
                  <p className="prose-body mt-2 text-xs text-faint">
                    Say it out loud first, or put your hands on the controller and do it.
                  </p>
                </div>
              )}
            </div>
          </Panel>
        </>
      )}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cx(
        'rounded-full border px-2.5 py-1 text-xs font-medium leading-snug transition-colors',
        on
          ? 'border-accent/40 bg-accent/10 text-accent'
          : 'border-line/15 text-faint hover:border-line/30 hover:text-body',
      )}
    >
      {children}
    </button>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { ButtonId, Step } from '../types';
import { BUTTONS, DIRECTION_LABEL } from '../content/controller';
import DualSense, { type StickState } from './DualSense';
import { Button, Kbd, cx } from './ui';

/*
  Plays an input sequence on the controller: one step at a time, with
  play, pause, step and replay. Every tutorial in the app drives this,
  so a technique is always shown on the controller and never only described.
*/

/*
  How long a step stays on screen.

  It was 1500 plus a 320 gap, so nearly two seconds passed between pressing
  Play and anything on screen changing. Long enough that the button looked
  broken, and long enough that the natural response was to press it again,
  which paused it. Shorter, and with the timer below showing the wait, a
  sequence now visibly runs.
*/
const DEFAULT_HOLD = 1100;
const GAP = 240;

/** Writes one step the way a guide would say it out loud. */
export function stepText(step: Step): string {
  const bits: string[] = [];
  if (step.buttons && step.buttons.length > 0) {
    const names = step.buttons.map((b) => BUTTONS[b].name).join(' + ');
    const verb =
      step.press === 'hold'
        ? 'Hold'
        : step.press === 'double-tap'
          ? 'Double tap'
          : step.press === 'release'
            ? 'Release'
            : 'Press';
    bits.push(`${verb} ${names}`);
  }
  if (step.stick) {
    const stick = BUTTONS[step.stick.id].name.toLowerCase();
    const dirs = step.stick.dirs.map((d) => DIRECTION_LABEL[d].toLowerCase()).join(', then ');
    const verb =
      step.stick.press === 'flick'
        ? 'Flick'
        : step.stick.press === 'hold'
          ? 'Hold'
          : step.stick.press === 'rotate'
            ? 'Roll'
            : 'Move';
    bits.push(`${verb} the ${stick} ${dirs}`);
  }
  return bits.join(', and ');
}

function stepToState(step: Step): { active: ButtonId[]; sticks: Partial<Record<'lstick' | 'rstick', StickState>> } {
  const active: ButtonId[] = [...(step.buttons ?? [])];
  const sticks: Partial<Record<'lstick' | 'rstick', StickState>> = {};
  if (step.stick) {
    sticks[step.stick.id] = { dirs: step.stick.dirs, frame: step.stick.frame };
    active.push(step.stick.id);
  }
  return { active, sticks };
}

type Props = {
  steps: Step[];
  /** Shown under the controller when nothing is playing. */
  title?: string;
  /** Keeps every earlier step lit, for inputs that are held through the move. */
  cumulative?: boolean;
  className?: string;
  /** Starts playing as soon as it appears. Off by default so pages stay calm. */
  autoPlay?: boolean;
};

export default function ControllerDemo({ steps, title, cumulative = false, className, autoPlay = false }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(autoPlay && steps.length > 1);
  /* Bumped on every press, so the step timer restarts and the press is seen
     even when the step on screen does not change. */
  const [nonce, setNonce] = useState(0);
  const timer = useRef<number | null>(null);

  const clear = useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  // Advance while playing, pausing between steps so each one reads clearly.
  useEffect(() => {
    if (!playing || steps.length === 0) return;
    const step = steps[index];
    const wait = (step?.holdMs ?? DEFAULT_HOLD) + GAP;
    timer.current = window.setTimeout(() => {
      // Stopping is decided here rather than inside the state updater, which
      // React is free to run more than once.
      if (index >= steps.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, wait);
    return clear;
  }, [playing, index, steps, clear]);

  // A different tutorial means starting again from the first step.
  useEffect(() => {
    setIndex(0);
    setPlaying(autoPlay && steps.length > 1);
  }, [steps, autoPlay]);

  const current = steps[index];

  const { active, sticks } = useMemo(() => {
    if (!current) return { active: [] as ButtonId[], sticks: {} };
    if (!cumulative) return stepToState(current);
    // Held inputs stay lit through the later steps of the same move.
    const merged: ButtonId[] = [];
    const mergedSticks: Partial<Record<'lstick' | 'rstick', StickState>> = {};
    for (let i = 0; i <= index; i += 1) {
      const s = steps[i];
      if (!s) continue;
      const isLast = i === index;
      if (s.press === 'hold' || isLast) {
        for (const b of s.buttons ?? []) if (!merged.includes(b)) merged.push(b);
      }
      if (s.stick && isLast) {
        mergedSticks[s.stick.id] = { dirs: s.stick.dirs, frame: s.stick.frame };
        if (!merged.includes(s.stick.id)) merged.push(s.stick.id);
      }
    }
    return { active: merged, sticks: mergedSticks };
  }, [current, cumulative, index, steps]);

  const go = useCallback(
    (next: number) => {
      clear();
      setPlaying(false);
      setIndex(Math.max(0, Math.min(steps.length - 1, next)));
    },
    [clear, steps.length],
  );

  /*
    Play from where it makes sense to play from.

    Pressing Play on the last step used to set playing, wait for the step's
    hold, find there was nowhere to advance to and stop again: the button
    changed to Pause and back and nothing else happened at all. Sitting on
    the last step is the normal way to end up looking at a sequence, so that
    was most of the presses. From the end it now starts again.
  */
  const play = useCallback(() => {
    clear();
    if (index >= steps.length - 1) setIndex(0);
    setNonce((n) => n + 1);
    setPlaying(true);
  }, [clear, index, steps.length]);

  const pause = useCallback(() => {
    clear();
    setPlaying(false);
  }, [clear]);

  const replay = useCallback(() => {
    clear();
    setIndex(0);
    setNonce((n) => n + 1);
    setPlaying(true);
  }, [clear]);

  if (steps.length === 0) return null;

  const multi = steps.length > 1;
  const held = current?.press === 'hold';
  const atEnd = index >= steps.length - 1;

  return (
    <div className={cx('flex flex-col', className)}>
      <div className="relative">
        <DualSense
          active={active}
          sticks={sticks}
          pulse={held}
          caption={title}
        />
      </div>

      {/* What this step is, and how long it has left. */}
      <div
        className={cx(
          'relative mt-4 min-h-[5.5rem] overflow-hidden rounded-xl border bg-sunken/60 p-4 transition-colors',
          playing ? 'border-accent/40' : 'border-line/10',
        )}
      >
        {/*
          The step timer. Without it, pressing Play changed nothing on screen
          until the step ended, so the button read as dead and the obvious
          response was to press it again, which paused it.
        */}
        {playing && (
          <div
            key={`${index}-${nonce}`}
            className="absolute inset-x-0 top-0 h-[3px] origin-left animate-fill bg-accent"
            style={{ animationDuration: `${(steps[index]?.holdMs ?? DEFAULT_HOLD) + GAP}ms` }}
            aria-hidden
          />
        )}
        <div className="flex flex-wrap items-center gap-2">
          {multi && (
            <span className="font-mono text-[0.72rem] text-faint">
              Step {index + 1} of {steps.length}
            </span>
          )}
          {playing && (
            <span className="font-mono text-[0.72rem] font-medium text-accent">playing</span>
          )}
          {current?.press === 'hold' && <Kbd>hold</Kbd>}
          {current?.press === 'double-tap' && <Kbd>double tap</Kbd>}
          {current?.stick?.press === 'flick' && <Kbd>flick</Kbd>}
        </div>
        <p className="mt-1.5 font-display text-[1.02rem] font-medium text-ink">{current?.label}</p>
        {current?.detail && <p className="prose-body mt-1 text-[0.86rem]">{current.detail}</p>}
        <p className="mt-2 font-mono text-[0.76rem] text-accent">{current ? stepText(current) : ''}</p>
      </div>

      {/*
        Only worth showing when there is a sequence. A single input has
        nothing to step through, and a row of dead controls under it is the
        sort of clutter that makes a page look busier than it is.
      */}
      {multi && (
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <Button size="sm" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous step">
            <ChevronLeft size={15} aria-hidden />
          </Button>
          <Button
            size="sm"
            variant="solid"
            onClick={playing ? pause : play}
            aria-label={playing ? 'Pause the sequence' : 'Play the sequence'}
          >
            {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
            {playing ? 'Pause' : atEnd ? 'Play again' : 'Play'}
          </Button>
          <Button
            size="sm"
            onClick={() => go(index + 1)}
            disabled={index >= steps.length - 1}
            aria-label="Next step"
          >
            <ChevronRight size={15} aria-hidden />
          </Button>
          <Button size="sm" variant="quiet" onClick={replay} aria-label="Replay from the start">
            <RotateCcw size={14} aria-hidden />
            Replay
          </Button>
        </div>

        <div className="flex items-center gap-1.5" aria-hidden>
          {steps.map((s, i) => (
            <button
              key={`${s.label}-${i}`}
              type="button"
              onClick={() => go(i)}
              title={s.label}
              className={cx(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-6 bg-accent' : 'w-1.5 bg-line/20 hover:bg-line/40',
              )}
            />
          ))}
        </div>
      </div>
      )}
    </div>
  );
}

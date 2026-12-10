import { useState } from 'react';
import { Check, ChevronDown, Lightbulb, Star, TriangleAlert } from 'lucide-react';
import type { Move } from '../types';
import { buttonsText } from '../content/controller';
import { sourcesFor } from '../content/sources';
import ControllerDemo from './ControllerDemo';
import {
  Bullets, Button, DifficultyPill, Kbd, Panel, Pill, Stars, VerificationBadge, VerificationNote, cx,
} from './ui';
import { actions, useSaved } from '../lib/store';

/*
  One tutorial. Collapsed it shows the name and the input, which is what
  somebody mid match needs. Expanded it shows the controller sequence,
  the timing, the mistakes and a match situation.
*/

export default function MoveCard({ move, defaultOpen = false }: { move: Move; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const saved = useSaved();
  const fav = saved.favourites.includes(move.id);
  const done = saved.completed.includes(move.id);

  return (
    <Panel
      className={cx(
        'overflow-hidden transition-colors',
        open && 'border-accent/25',
        done && !open && 'border-good/20',
      )}
    >
      {/*
        The two action buttons sit over the card rather than beside it. Beside
        it they take a fixed width out of every line of the summary, which on a
        phone leaves the text wrapping in a column barely half the screen wide.
        Only the title row keeps clear of them.
      */}
      <div className="relative p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="block w-full text-left"
        >
          <div className="flex flex-wrap items-center gap-2 pr-[4.75rem]">
            <h3 className="font-display text-[1.06rem] font-semibold leading-snug text-ink">{move.title}</h3>
            {move.stars !== undefined && <Stars count={move.stars} />}
            {done && (
              <span className="inline-flex items-center gap-1 text-[0.7rem] font-medium uppercase tracking-wider text-good">
                <Check size={12} /> Learned
              </span>
            )}
          </div>
          <p className="prose-body mt-1.5">{move.summary}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Kbd>{move.inputText}</Kbd>
            <DifficultyPill level={move.difficulty} />
            <VerificationBadge level={move.verification} compact />
          </div>
        </button>

        <div className="absolute right-3 top-3 flex shrink-0 items-center gap-1 sm:right-4 sm:top-4">
          <Button
            variant="quiet"
            size="sm"
            onClick={() => actions.toggleFavourite(move.id)}
            aria-pressed={fav}
            aria-label={fav ? `Remove ${move.title} from favourites` : `Save ${move.title} to favourites`}
            title={fav ? 'Saved' : 'Save to favourites'}
          >
            <Star size={15} className={fav ? 'fill-warn text-warn' : undefined} />
          </Button>
          <Button
            variant="quiet"
            size="sm"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? `Collapse ${move.title}` : `Expand ${move.title}`}
          >
            <ChevronDown size={16} className={cx('transition-transform', open && 'rotate-180')} />
          </Button>
        </div>
      </div>

      {open && (
        <div className="animate-rise border-t border-line/10">
          <div className="grid gap-6 p-4 sm:p-5 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
            <div>
              <ControllerDemo steps={move.steps} title={move.inputText} cumulative={move.steps.length <= 4} />
              {move.aka && move.aka.length > 0 && (
                <p className="mt-3 text-[0.78rem] text-faint">Also called: {move.aka.join(', ')}</p>
              )}
            </div>

            <div className="min-w-0 space-y-5">
              {move.motion && (
                <div className="flex flex-wrap gap-2">
                  <Pill tone="neutral">
                    {move.motion === 'both' ? 'Standing or running' : move.motion === 'running' ? 'Running only' : 'Standing only'}
                  </Pill>
                  {move.combinesWith && move.combinesWith.length > 0 && (
                    <Pill tone="accent">Combines with {move.combinesWith.length} other moves</Pill>
                  )}
                </div>
              )}

              {move.timing && <Field label="Timing" text={move.timing} />}
              {move.positioning && <Field label="Positioning" text={move.positioning} />}

              {move.whenToUse && move.whenToUse.length > 0 && (
                <Bullets title="When it is the right choice" items={move.whenToUse} />
              )}

              {move.mistakes && move.mistakes.length > 0 && (
                <Bullets title="Common mistakes" items={move.mistakes} tone="warn" icon={TriangleAlert} />
              )}

              {move.example && (
                <div className="rounded-xl border border-accent/18 bg-accent/[0.06] p-4">
                  <p className="label mb-1.5 text-accent">In a match</p>
                  <p className="prose-body text-ink/90">{move.example}</p>
                </div>
              )}

              {(move.beginner || move.advanced) && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {move.beginner && <Tip label="If you are starting out" text={move.beginner} />}
                  {move.advanced && <Tip label="Once it is automatic" text={move.advanced} />}
                </div>
              )}

              {move.combinesWith && move.combinesWith.length > 0 && (
                <div>
                  <p className="label mb-2">Combines with</p>
                  <div className="flex flex-wrap gap-1.5">
                    {move.combinesWith.map((c) => (
                      <Kbd key={c}>{c}</Kbd>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 border-t border-line/10 pt-4">
                <VerificationNote level={move.verification} />
                {move.note && <p className="text-[0.82rem] leading-relaxed text-muted">{move.note}</p>}
                {move.sources && move.sources.length > 0 && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {sourcesFor(move.sources).map((s) => (
                      <a key={s.id} href={s.url} target="_blank" rel="noreferrer noopener" className="link text-[0.78rem]">
                        {s.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  variant={done ? 'solid' : 'ghost'}
                  size="sm"
                  onClick={() => actions.toggleCompleted(move.id)}
                  aria-pressed={done}
                >
                  <Check size={14} />
                  {done ? 'Learned' : 'Mark as learned'}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => actions.toggleFavourite(move.id)} aria-pressed={fav}>
                  <Star size={14} className={fav ? 'fill-warn text-warn' : undefined} />
                  {fav ? 'Saved' : 'Save'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}

function Field({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="label mb-1.5">{label}</p>
      <p className="prose-body">{text}</p>
    </div>
  );
}

function Tip({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl border border-line/12 bg-sunken/60 p-3.5">
      <p className="label mb-1.5 flex items-center gap-1.5">
        <Lightbulb size={12} /> {label}
      </p>
      <p className="text-[0.84rem] leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/** Used by the quick controls table, where only the input line is wanted. */
export function moveInputLine(move: Move): string {
  const first = move.steps.find((s) => s.buttons && s.buttons.length > 0);
  return first?.buttons ? buttonsText(first.buttons) : move.inputText;
}

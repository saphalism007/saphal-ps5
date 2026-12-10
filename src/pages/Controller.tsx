import { useEffect, useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import type { ButtonId, ContextId, GameId } from '../types';
import { BUTTONS, BUTTON_ORDER, buttonsText } from '../content/controller';
import { ALL_BUTTON_ROLES } from '../content';
import { GAME_BY_ID } from '../content/games';
import { MOVE_BY_ID } from '../content';
import { sourcesFor } from '../content/sources';
import DualSense from '../components/DualSense';
import { Link, navigate, useRoute } from '../lib/router';
import {
  Bullets, Kbd, PageHead, Panel, VerificationBadge, VerificationNote, cx,
} from '../components/ui';

/*
  Brief section 4A, and the same component serves all three games.
  Every input on the controller is clickable, and what it does changes
  with the context you pick, because in a football game the same button
  tackles when you are defending and shoots when you are attacking.
*/

export default function Controller({ game }: { game: GameId }) {
  const route = useRoute();
  const meta = GAME_BY_ID.get(game);

  const roles = useMemo(() => ALL_BUTTON_ROLES.filter((b) => b.game === game), [game]);

  /* Contexts that actually have content, in the order the game metadata lists them. */
  const contexts = useMemo(() => {
    const present = new Set(roles.map((r) => r.context));
    const ordered = (meta?.contexts ?? []).filter((c) => present.has(c.id));
    const extra = [...present].filter((id) => !ordered.some((c) => c.id === id));
    return [
      ...ordered,
      ...extra.map((id) => ({ id, title: titleFor(id), blurb: '' })),
    ];
  }, [roles, meta]);

  const queryContext = route.query.get('context') as ContextId | null;
  const queryButton = route.query.get('button') as ButtonId | null;

  const [context, setContext] = useState<ContextId>(
    queryContext && contexts.some((c) => c.id === queryContext)
      ? queryContext
      : (contexts[0]?.id ?? 'attacking'),
  );
  const [selected, setSelected] = useState<ButtonId | null>(queryButton);

  useEffect(() => {
    if (queryContext && contexts.some((c) => c.id === queryContext)) setContext(queryContext);
    if (queryButton) setSelected(queryButton);
  }, [queryContext, queryButton, contexts]);

  const inContext = roles.filter((r) => r.context === context);
  const covered = new Set(inContext.map((r) => r.button));

  /* Pick the entry for the selected button in this context, or in any context. */
  const entry =
    inContext.find((r) => r.button === selected) ??
    roles.find((r) => r.button === selected) ??
    null;

  function pick(id: ButtonId) {
    setSelected(id);
    const other = roles.find((r) => r.button === id);
    if (!covered.has(id) && other) setContext(other.context);
    navigate(`/${game}/controller?button=${id}&context=${covered.has(id) ? context : other?.context ?? context}`, {
      replace: true,
    });
  }

  return (
    <div>
      <PageHead
        eyebrow={meta?.shortTitle ?? 'Controller'}
        title="Controller guide"
        lead="Click any button on the controller. What it does changes with the context, so pick the one you are in first."
      />

      {/* --------------------------------------------------- context picker */}
      <div className="no-scrollbar -mx-1 mb-6 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {contexts.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setContext(c.id);
              navigate(`/${game}/controller?context=${c.id}${selected ? `&button=${selected}` : ''}`, { replace: true });
            }}
            aria-pressed={context === c.id}
            className={cx(
              'shrink-0 rounded-xl border px-3.5 py-2 text-[0.85rem] font-medium transition-colors',
              context === c.id
                ? 'border-accent/40 bg-accent/12 text-ink'
                : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      {contexts.find((c) => c.id === context)?.blurb && (
        <p className="prose-body mb-6 max-w-2xl">{contexts.find((c) => c.id === context)?.blurb}</p>
      )}

      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
        {/* -------------------------------------------------- the controller */}
        <div>
          <Panel className="p-4 sm:p-6">
            <DualSense
              interactive
              selected={selected}
              onSelect={pick}
              active={selected ? [selected] : []}
              caption={
                selected
                  ? `${BUTTONS[selected].name} selected. ${entry?.role ?? 'No guide entry in this context.'}`
                  : 'DualSense controller. Select a button to read what it does.'
              }
            />
            <p className="mt-3 text-center text-[0.78rem] text-faint">
              {selected ? BUTTONS[selected].name : 'Select any button, stick, trigger or the touchpad'}
            </p>
          </Panel>

          {/* ------------------------------------------------- the close-up */}
          {selected && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Panel className="p-3">
                <p className="label mb-2 px-1">Close up</p>
                <DualSense
                  active={[selected]}
                  zoomOn={selected}
                  zoomPadding={140}
                  caption={`Close up of ${BUTTONS[selected].name} on the controller.`}
                />
              </Panel>
              <Panel className="p-3">
                <p className="label mb-2 px-1">Where it sits</p>
                <DualSense
                  active={[selected]}
                  caption={`${BUTTONS[selected].name} shown on the whole controller.`}
                />
              </Panel>
            </div>
          )}

          {/* ------------------------------------------- every button listed */}
          <div className="mt-6">
            <p className="label mb-3">Every input in this context</p>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {BUTTON_ORDER.filter((id) => covered.has(id)).map((id) => {
                const r = inContext.find((x) => x.button === id);
                if (!r) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => pick(id)}
                    className={cx(
                      'flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors',
                      selected === id
                        ? 'border-accent/40 bg-accent/10'
                        : 'border-line/10 hover:border-line/22 hover:bg-line/[0.04]',
                    )}
                  >
                    <span className="kbd mt-0.5 shrink-0">{BUTTONS[id].short}</span>
                    <span className="min-w-0">
                      <span className="block text-[0.86rem] font-medium leading-snug text-ink">{r.role}</span>
                      <span className="block text-[0.76rem] leading-snug text-faint">{BUTTONS[id].name}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            {BUTTON_ORDER.filter((id) => !covered.has(id)).length > 0 && (
              <p className="mt-3 text-[0.78rem] text-faint">
                Not used in this context:{' '}
                {BUTTON_ORDER.filter((id) => !covered.has(id))
                  .map((id) => BUTTONS[id].name)
                  .join(', ')}
                .
              </p>
            )}
          </div>
        </div>

        {/* ------------------------------------------------- the detail panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          {entry ? (
            <Panel raised className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="kbd">{BUTTONS[entry.button].short}</span>
                <span className="font-display text-[1.1rem] font-semibold">{BUTTONS[entry.button].name}</span>
                <VerificationBadge level={entry.verification} compact />
              </div>

              <p className="font-display text-[1.02rem] font-medium text-accent">{entry.role}</p>
              <p className="prose-body mt-2">{entry.what}</p>

              {entry.press && entry.press.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.press.map((p) => (
                    <Kbd key={p}>{pressLabel(p)}</Kbd>
                  ))}
                </div>
              )}

              <div className="mt-5 border-t border-line/10 pt-4">
                <p className="label mb-1.5">How and when</p>
                <p className="prose-body">{entry.how}</p>
              </div>

              {entry.combos && entry.combos.length > 0 && (
                <div className="mt-5 border-t border-line/10 pt-4">
                  <p className="label mb-3">Combinations</p>
                  <ul className="space-y-2">
                    {entry.combos.map((c) => {
                      const text = buttonsText([entry.button, ...c.with]);
                      const move = c.moveId ? MOVE_BY_ID.get(c.moveId) : undefined;
                      return (
                        <li key={text} className="rounded-lg border border-line/10 bg-sunken/50 p-3">
                          <span className="kbd">{text}</span>
                          <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{c.does}</p>
                          {move && (
                            <Link
                              to={`/${move.game}/${move.section}?move=${move.id}`}
                              className="link mt-1.5 inline-block text-[0.78rem]"
                            >
                              {move.title}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {entry.examples && entry.examples.length > 0 && (
                <div className="mt-5 border-t border-line/10 pt-4">
                  <Bullets title="Examples" items={entry.examples} />
                </div>
              )}

              {(entry.beginner || entry.advanced) && (
                <div className="mt-5 space-y-3 border-t border-line/10 pt-4">
                  {entry.beginner && (
                    <div>
                      <p className="label mb-1.5">If you are starting out</p>
                      <p className="text-[0.84rem] leading-relaxed text-muted">{entry.beginner}</p>
                    </div>
                  )}
                  {entry.advanced && (
                    <div>
                      <p className="label mb-1.5">Once it is automatic</p>
                      <p className="text-[0.84rem] leading-relaxed text-muted">{entry.advanced}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5 space-y-3 border-t border-line/10 pt-4">
                <p className="text-[0.78rem] leading-relaxed text-faint">{BUTTONS[entry.button].hardware}</p>
                <VerificationNote level={entry.verification} />
                {entry.note && <p className="text-[0.8rem] leading-relaxed text-muted">{entry.note}</p>}
                {entry.sources && entry.sources.length > 0 && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {sourcesFor(entry.sources).map((s) => (
                      <a key={s.id} href={s.url} target="_blank" rel="noreferrer noopener" className="link text-[0.76rem]">
                        {s.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Panel>
          ) : (
            <Panel className="p-6">
              <Info size={18} className="mb-3 text-accent" />
              <p className="font-display text-[1.02rem] font-medium">
                {selected ? `${BUTTONS[selected].name} has no entry here` : 'Pick a button'}
              </p>
              <p className="prose-body mt-2 text-[0.88rem]">
                {selected
                  ? 'That input is not used in this context. Try another context, or pick a different button.'
                  : 'Click any input on the controller, or any row in the list, to read what it does in this context.'}
              </p>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

function pressLabel(p: string): string {
  const map: Record<string, string> = {
    tap: 'Tap', hold: 'Hold', 'double-tap': 'Double tap', release: 'Release', flick: 'Flick', rotate: 'Roll',
  };
  return map[p] ?? p;
}

function titleFor(id: string): string {
  const map: Record<string, string> = {
    attacking: 'Attacking', defending: 'Defending', setPiece: 'Set pieces', menu: 'Menus',
    goalkeeper: 'Goalkeeper', onFoot: 'On foot', driving: 'Driving', combat: 'Combat',
    stealth: 'Stealth', movement: 'Movement', gunplay: 'Gunplay', equipment: 'Equipment',
  };
  return map[id] ?? id;
}

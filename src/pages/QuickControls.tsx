import { useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import type { GameId } from '../types';
import { BUTTONS, BUTTON_ORDER, buttonsText } from '../content/controller';
import { ALL_BUTTON_ROLES, movesForGame } from '../content';
import { GAMES } from '../content/games';
import { MW4_LAYOUT_NOTE } from '../content/mw4';
import { Button, Kbd, PageHead, Panel, VerificationBadge, cx } from '../components/ui';
import { Link } from '../lib/router';

/*
  Brief section 8, second half. One dense page, no expanding cards, meant to
  be glanced at with a controller in your hands. Grouped by context so the
  thing you want is where you expect it.
*/

export default function QuickControls() {
  const [game, setGame] = useState<GameId>('fc27');
  const [term, setTerm] = useState('');

  const roles = useMemo(() => ALL_BUTTON_ROLES.filter((b) => b.game === game), [game]);

  const contexts = useMemo(() => {
    const present = [...new Set(roles.map((r) => r.context))];
    const meta = GAMES.find((g) => g.id === game)?.contexts ?? [];
    const ordered = meta.filter((c) => present.includes(c.id)).map((c) => ({ id: c.id, title: c.title }));
    const extra = present.filter((id) => !ordered.some((c) => c.id === id)).map((id) => ({ id, title: id }));
    return [...ordered, ...extra];
  }, [roles, game]);

  const q = term.trim().toLowerCase();

  /* Every combination in this game's tutorials, as a compact table. */
  const combos = useMemo(() => {
    const out: { input: string; does: string; href: string; verification: string }[] = [];
    for (const m of movesForGame(game)) {
      out.push({
        input: m.inputText,
        does: m.title,
        href: `/${game}/${m.section}?move=${m.id}`,
        verification: m.verification,
      });
    }
    return out;
  }, [game]);

  const shownCombos = q.length === 0
    ? combos
    : combos.filter((c) => `${c.input} ${c.does}`.toLowerCase().includes(q));

  return (
    <div data-game={game}>
      <PageHead
        title="Quick controls"
        lead="Every control on one page, with no cards to open. Built for a glance mid match rather than a read."
        aside={
          <Button variant="ghost" size="sm" onClick={() => window.print()}>
            <Printer size={14} /> Print
          </Button>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1">
          {GAMES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGame(g.id)}
              aria-pressed={game === g.id}
              className={cx(
                'rounded-lg border px-3 py-2 text-[0.82rem] font-medium transition-colors',
                game === g.id
                  ? 'border-accent/40 bg-accent/12 text-ink'
                  : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
              )}
            >
              {g.shortTitle}
            </button>
          ))}
        </div>

        <div className="relative min-w-[13rem] flex-1 sm:max-w-xs">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            type="search"
            placeholder="Filter"
            aria-label="Filter quick controls"
            className="w-full rounded-lg border border-line/12 bg-sunken/70 py-2 pl-9 pr-3 text-[0.84rem] text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
          />
        </div>
      </div>

      {game === 'mw4' && (
        <Panel className="mb-6 p-4">
          <p className="text-[0.84rem] leading-relaxed text-muted">{MW4_LAYOUT_NOTE}</p>
        </Panel>
      )}

      {/* ----------------------------------------------- per button, per context */}
      <div className="space-y-8">
        {contexts.map((c) => {
          const rows = BUTTON_ORDER
            .map((id) => roles.find((r) => r.button === id && r.context === c.id))
            .filter((r): r is NonNullable<typeof r> => Boolean(r))
            .filter((r) => q.length === 0 || `${BUTTONS[r.button].name} ${r.role} ${r.what}`.toLowerCase().includes(q));
          if (rows.length === 0) return null;
          return (
            <section key={c.id}>
              <h2 className="mb-3 font-display text-[1.1rem] font-semibold capitalize">{c.title}</h2>
              <Panel className="divide-y divide-line/8 overflow-hidden">
                {rows.map((r) => (
                  <div key={`${r.button}-${r.context}`} className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 p-3.5">
                    <span className="kbd shrink-0">{BUTTONS[r.button].short}</span>
                    <span className="w-36 shrink-0 text-[0.86rem] font-medium text-ink">{r.role}</span>
                    <span className="min-w-[14rem] flex-1 text-[0.82rem] leading-relaxed text-muted">{r.what}</span>
                    <VerificationBadge level={r.verification} compact />
                  </div>
                ))}
              </Panel>
            </section>
          );
        })}

        {/* ---------------------------------------------------- every combination */}
        <section>
          <h2 className="mb-3 font-display text-[1.1rem] font-semibold">Every combination</h2>
          <Panel className="divide-y divide-line/8 overflow-hidden">
            {shownCombos.map((c) => (
              <Link
                key={`${c.href}`}
                to={c.href}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 p-3.5 transition-colors hover:bg-line/[0.04]"
              >
                <span className="min-w-[11rem] shrink-0">
                  <Kbd>{c.input}</Kbd>
                </span>
                <span className="min-w-0 flex-1 text-[0.86rem] text-ink">{c.does}</span>
              </Link>
            ))}
            {shownCombos.length === 0 && (
              <p className="p-5 text-[0.84rem] text-faint">Nothing matches that filter.</p>
            )}
          </Panel>
        </section>

        {/* ------------------------------------------------- hardware reference */}
        <section>
          <h2 className="mb-3 font-display text-[1.1rem] font-semibold">The controller itself</h2>
          <Panel className="divide-y divide-line/8 overflow-hidden">
            {BUTTON_ORDER.filter(
              (id) => q.length === 0 || `${BUTTONS[id].name} ${BUTTONS[id].hardware}`.toLowerCase().includes(q),
            ).map((id) => (
              <div key={id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 p-3.5">
                <span className="kbd shrink-0">{BUTTONS[id].short}</span>
                <span className="w-32 shrink-0 text-[0.86rem] font-medium text-ink">{BUTTONS[id].name}</span>
                <span className="min-w-[14rem] flex-1 text-[0.82rem] leading-relaxed text-muted">
                  {BUTTONS[id].hardware}
                </span>
              </div>
            ))}
          </Panel>
          <p className="mt-3 text-[0.78rem] text-faint">
            Shorthand used through the app: {buttonsText(['l1', 'circle'])} means hold the first and press the
            second.
          </p>
        </section>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import type { GameId, Move, Verification } from '../types';
import { GAMES } from '../content/games';
import { movesForGame } from '../content';
import { Button, PageHead, Panel, cx } from '../components/ui';

/*
  Every control for one game on a single page.

  The tutorial pages teach one mechanic at a time, which is right for
  learning and wrong for the moment you are mid match and cannot remember
  which trigger it was. This is that second thing: no explanation, no
  controller, just the name and the input, dense enough to scan and plain
  enough to print and leave beside the console.

  It is derived from the same tutorials, so a correction made once still
  only has to be made once.
*/

/* Carried over and unverified entries are marked, because a sheet beside
   the console is exactly where an unchecked control would do its damage. */
const MARK: Partial<Record<Verification, { sign: string; says: string }>> = {
  'carried-over': { sign: '~', says: 'carried over from the previous edition, worth confirming in the game' },
  unverified: { sign: '?', says: 'not confirmed' },
};

export default function CheatSheet({ game }: { game: GameId }) {
  const meta = GAMES.find((g) => g.id === game);
  const all = useMemo(() => movesForGame(game), [game]);
  const [filter, setFilter] = useState('');

  const groups = useMemo(() => {
    const term = filter.trim().toLowerCase();
    const matched = term
      ? all.filter(
          (m) =>
            m.title.toLowerCase().includes(term) ||
            m.inputText.toLowerCase().includes(term) ||
            (m.aka ?? []).some((a) => a.toLowerCase().includes(term)),
        )
      : all;
    const by = new Map<string, Move[]>();
    for (const m of matched) {
      const list = by.get(m.section) ?? [];
      list.push(m);
      by.set(m.section, list);
    }
    return [...by.entries()]
      .map(([section, moves]) => ({
        section,
        moves: [...moves].sort((a, b) => a.title.localeCompare(b.title)),
      }))
      .sort((a, b) => a.section.localeCompare(b.section));
  }, [all, filter]);

  const shown = groups.reduce((n, g) => n + g.moves.length, 0);
  const marked = useMemo(
    () => all.some((m) => m.verification === 'carried-over' || m.verification === 'unverified'),
    [all],
  );

  if (!meta) return null;

  return (
    <div className="space-y-5">
      <div className="print-hide">
        <PageHead
          eyebrow={meta.title}
          title="Cheat sheet"
          lead="Every control in the app for this game, on one page, with nothing in the way. Made to be scanned mid match or printed and left beside the console."
          aside={
            <Button variant="solid" onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden />
              Print
            </Button>
          }
        />
      </div>

      {/* Only on screen: paper does not need a search box. */}
      <div className="print-hide flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter by name or input"
          aria-label="Filter the cheat sheet"
          className="min-w-[11rem] flex-1 rounded-lg border border-line/14 bg-sunken/60 px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-accent/40 focus:outline-none"
        />
        <p className="font-mono text-[0.72rem] text-faint">
          {shown} of {all.length}
        </p>
      </div>

      {/* The sheet itself. */}
      <div className="print-sheet space-y-5">
        <div className="hidden print:block">
          <h1 className="text-xl font-semibold">{meta.title}, every control</h1>
          <p className="text-xs text-faint">Saphal PS5</p>
        </div>

        {groups.length === 0 ? (
          <Panel>
            <p className="prose-body p-6 text-center">Nothing matches that.</p>
          </Panel>
        ) : (
          groups.map((group) => (
            <Panel key={group.section}>
              <div className="p-4 sm:p-5">
                <h2 className="label mb-3">
                  {group.section} <span className="text-faint">({group.moves.length})</span>
                </h2>
                <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
                  {group.moves.map((m) => {
                    const mark = MARK[m.verification];
                    return (
                      <li
                        key={m.id}
                        /* Wrapping, not shrinking: an input like 'Hold L1 + R1,
                           then right stick in a direction' is longer than half a
                           column, and holding it on one line pushed the page
                           sideways. It drops under the name instead. */
                        className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b border-line/[0.06] py-1.5 last:border-0"
                      >
                        <span className="min-w-0 text-sm leading-snug">
                          {m.title}
                          {mark && (
                            <span
                              className="ml-1 font-mono text-[0.7rem] text-warn"
                              title={mark.says}
                              aria-label={mark.says}
                            >
                              {mark.sign}
                            </span>
                          )}
                        </span>
                        <span className={cx('min-w-0 font-mono text-[0.76rem] leading-snug', 'text-accent')}>
                          {m.inputText}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Panel>
          ))
        )}

        {marked && (
          <p className="prose-body text-xs">
            <span className="font-mono text-warn">~</span> carried over from the previous edition and
            worth confirming in the game.{' '}
            <span className="font-mono text-warn">?</span> not confirmed. Everything else is from an
            official or specialist source, listed on the Sources page.
          </p>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ChevronDown, TriangleAlert } from 'lucide-react';
import type { DefendingMistake } from '../content/fc27/defending';
import { MOVE_BY_ID } from '../content';
import { Panel, cx } from './ui';
import { Link } from '../lib/router';

/*
  Brief section 4E asks for a part titled "Stop making these defending
  mistakes". Each one names the habit, says why it costs goals, and gives the
  thing to do instead, with a link to the tutorial that teaches it.
*/

export default function DefendingMistakes({ mistakes }: { mistakes: DefendingMistake[] }) {
  const [open, setOpen] = useState(true);

  return (
    <Panel className={cx('mb-8 overflow-hidden border-warn/20')}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 p-5 text-left"
      >
        <TriangleAlert size={18} className="shrink-0 text-warn" />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-[1.15rem] font-semibold">Stop making these defending mistakes</h2>
          <p className="prose-body mt-1 text-[0.87rem]">
            Ten habits that concede goals. Most players do at least four of them.
          </p>
        </div>
        <ChevronDown size={17} className={cx('shrink-0 text-faint transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="animate-rise divide-y divide-line/8 border-t border-line/10">
          {mistakes.map((m, i) => {
            const move = m.moveId ? MOVE_BY_ID.get(m.moveId) : undefined;
            return (
              <div key={m.id} className="grid gap-3 p-5 sm:grid-cols-[1.6rem_minmax(0,1fr)]">
                <span className="hidden text-[0.8rem] font-semibold text-faint sm:block">{i + 1}</span>
                <div className="min-w-0">
                  <p className="text-[0.95rem] font-semibold text-ink">{m.wrong}</p>
                  <p className="prose-body mt-1.5 text-[0.86rem]">{m.why}</p>
                  <div className="mt-3 rounded-lg border border-good/18 bg-good/[0.05] p-3.5">
                    <p className="label mb-1.5 text-good">Do this instead</p>
                    <p className="text-[0.86rem] leading-relaxed text-ink/85">{m.instead}</p>
                    {move && (
                      <Link to={`/${move.game}/${move.section}?move=${move.id}`} className="link mt-2 inline-block text-[0.8rem]">
                        {move.title}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Panel>
  );
}

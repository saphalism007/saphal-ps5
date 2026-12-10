import { useState } from 'react';
import { ChevronDown, Info, TriangleAlert } from 'lucide-react';
import { TACTIC_TOPICS } from '../content/fc27';
import {
  Bullets, DifficultyPill, PageHead, Panel, VerificationBadge, cx,
} from '../components/ui';

/*
  Brief section 4H. Each topic explains what the setting changes on the pitch,
  then when to go higher and when to go lower, which is the part most guides
  leave out.
*/

export default function Tactics() {
  const [open, setOpen] = useState<string | null>(TACTIC_TOPICS[0]?.id ?? null);

  return (
    <div>
      <PageHead
        eyebrow="EA Sports FC 27"
        title="Tactical masterclass"
        lead="What each tactical setting actually changes, and how to choose a value rather than copying one."
      />

      <Panel className="mb-7 flex gap-3 p-5">
        <Info size={17} className="mt-0.5 shrink-0 text-accent" />
        <p className="prose-body text-[0.89rem]">
          Not every setting is available in every game mode, and the names move between editions. Treat the
          principles here as stable and check the names against your own tactics screen. Where a setting
          belongs to one mode only, the entry says so.
        </p>
      </Panel>

      <div className="space-y-3">
        {TACTIC_TOPICS.map((t) => {
          const isOpen = open === t.id;
          return (
            <Panel key={t.id} className={cx('overflow-hidden', isOpen && 'border-accent/25')}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : t.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start gap-3 p-5 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-[1.06rem] font-semibold">{t.title}</h2>
                    <DifficultyPill level={t.difficulty} />
                    <VerificationBadge level={t.verification} compact />
                  </div>
                  <p className="prose-body mt-1.5">{t.summary}</p>
                  {t.aka && t.aka.length > 0 && (
                    <p className="mt-1.5 text-[0.76rem] text-faint">Also called: {t.aka.join(', ')}</p>
                  )}
                </div>
                <ChevronDown
                  size={17}
                  className={cx('mt-1 shrink-0 text-faint transition-transform', isOpen && 'rotate-180')}
                />
              </button>

              {isOpen && (
                <div className="animate-rise space-y-5 border-t border-line/10 p-5">
                  <div>
                    <p className="label mb-1.5">What it changes</p>
                    <p className="prose-body">{t.whatItDoes}</p>
                  </div>

                  <Bullets title="How to choose" items={t.howToChoose} />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-good/18 bg-good/[0.05] p-4">
                      <p className="label mb-1.5 text-good">Go higher when</p>
                      <p className="text-[0.86rem] leading-relaxed text-ink/85">{t.goHigher}</p>
                    </div>
                    <div className="rounded-xl border border-line/12 bg-sunken/60 p-4">
                      <p className="label mb-1.5">Go lower when</p>
                      <p className="text-[0.86rem] leading-relaxed text-muted">{t.goLower}</p>
                    </div>
                  </div>

                  <Bullets title="Common mistakes" items={t.mistakes} tone="warn" icon={TriangleAlert} />

                  {t.note && (
                    <p className="border-t border-line/10 pt-4 text-[0.82rem] leading-relaxed text-muted">{t.note}</p>
                  )}
                </div>
              )}
            </Panel>
          );
        })}
      </div>
    </div>
  );
}

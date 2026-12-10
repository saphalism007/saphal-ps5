import { TriangleAlert } from 'lucide-react';
import type { ConsoleTip } from '../types';
import { CONSOLE_TIPS, CONSOLE_TOPICS } from '../content/ps5';
import { sourcesFor } from '../content/sources';
import { icon } from '../lib/icons';
import { Fold, PageHead, Panel, SectionHead, VerificationBadge } from '../components/ui';

/*
  The console itself, rather than any game on it.

  All of it is from PlayStation's own support pages, because a wrong
  instruction about storage or Safe Mode costs a great deal more than a
  wrong instruction about a skill move. Menu paths are written the way the
  console writes them.
*/

export default function Console() {
  return (
    <div className="space-y-8">
      <PageHead
        eyebrow="PlayStation 5"
        title="The console"
        lead="The settings worth changing, the drive rules worth knowing before you buy, and what to do when it misbehaves. All of it from PlayStation's own support pages."
      />

      {CONSOLE_TOPICS.map((topic) => {
        const tips = CONSOLE_TIPS.filter((t) => t.topic === topic.id);
        if (tips.length === 0) return null;
        const Icon = icon(topic.icon);
        return (
          <section key={topic.id} className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line/12 bg-line/[0.05] text-accent">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <SectionHead title={topic.title} blurb={topic.blurb} id={topic.id} />
              </div>
            </div>
            <div className="space-y-3">
              {tips.map((tip) => (
                <TipCard key={tip.id} tip={tip} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function TipCard({ tip }: { tip: ConsoleTip }) {
  const sources = sourcesFor(tip.sources);
  return (
    <Panel>
      <div className="p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold tracking-tight">{tip.title}</h3>
          <VerificationBadge level={tip.verification} compact />
        </div>
        <p className="prose-body">{tip.summary}</p>

        {tip.where && (
          <p className="mt-3 rounded-lg border border-line/10 bg-sunken/60 px-3 py-2 font-mono text-[0.78rem] leading-snug text-accent">
            {tip.where}
          </p>
        )}

        {tip.steps && (
          <ol className="mt-3 space-y-1.5">
            {tip.steps.map((step, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="font-mono text-[0.72rem] text-faint">{i + 1}</span>
                <span className="prose-body text-sm">{step}</span>
              </li>
            ))}
          </ol>
        )}

        {tip.points && (
          <ul className="mt-3 space-y-1.5">
            {tip.points.map((point, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent/60" aria-hidden />
                <span className="prose-body text-sm">{point}</span>
              </li>
            ))}
          </ul>
        )}

        {tip.caution && (
          <div className="mt-3 flex gap-2.5 rounded-xl border border-warn/25 bg-warn/[0.06] p-3">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warn" aria-hidden />
            <p className="prose-body text-sm">{tip.caution}</p>
          </div>
        )}

        {sources.length > 0 && (
          <div className="mt-3">
            <Fold title="Where this comes from">
              <ul className="space-y-1.5">
                {sources.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noreferrer noopener" className="link text-sm">
                      {s.publisher}, {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Fold>
          </div>
        )}
      </div>
    </Panel>
  );
}

import { ExternalLink, Info } from 'lucide-react';
import { SOURCES } from '../content/sources';
import { ALL_BUTTON_ROLES, ALL_MOVES, PENDING_TOPICS } from '../content';
import { GAMES } from '../content/games';
import { PageHead, Panel, Pill, VerificationBadge, cx } from '../components/ui';

/*
  Brief section 10. Where everything came from, what is still unconfirmed,
  and what each verification label actually means.
*/

const KIND_LABEL: Record<string, string> = {
  official: 'Official',
  specialist: 'Specialist',
  community: 'Community',
};

export default function Sources() {
  const counts = countVerification();

  return (
    <div>
      <PageHead
        title="Sources and accuracy"
        lead="Every control in this app points at where it came from. Where nothing official exists, the entry says so rather than guessing."
      />

      {/* ------------------------------------------------- what labels mean */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-[1.25rem] font-semibold">What the labels mean</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {(['official', 'community', 'carried-over', 'unverified'] as const).map((level) => (
            <Panel key={level} className="p-4">
              <VerificationBadge level={level} />
              <p className="prose-body mt-2.5 text-[0.85rem]">{EXPLAIN[level]}</p>
              <p className="mt-2 text-[0.78rem] text-faint">{counts[level]} entries</p>
            </Panel>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------- still pending */}
      {PENDING_TOPICS.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-2 font-display text-[1.25rem] font-semibold">Not confirmed yet</h2>
          <p className="prose-body mb-4 max-w-2xl">
            Topics the brief asked for that this app will not state as fact, because nothing reliable covers
            them. They are listed rather than quietly left out.
          </p>
          <div className="space-y-3">
            {PENDING_TOPICS.map((t) => (
              <Panel key={`${t.game}-${t.topic}`} className="p-5" >
                <div data-game={t.game} className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-[1rem] font-semibold">{t.topic}</p>
                  <Pill tone="warn">{t.status}</Pill>
                  <span className="text-[0.74rem] uppercase tracking-wider text-faint">
                    {GAMES.find((g) => g.id === t.game)?.shortTitle}
                  </span>
                </div>
                <p className="prose-body mt-2 text-[0.87rem]">{t.detail}</p>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {/* ----------------------------------------------------- the registry */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-[1.25rem] font-semibold">Every source</h2>
        <div className="space-y-2">
          {(['official', 'specialist', 'community'] as const).map((kind) => {
            const list = SOURCES.filter((s) => s.kind === kind);
            if (list.length === 0) return null;
            return (
              <div key={kind} className="mb-6">
                <p className="label mb-3">{KIND_LABEL[kind]}</p>
                <Panel className="divide-y divide-line/8 overflow-hidden">
                  {list.map((s) => (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group block p-4 transition-colors hover:bg-line/[0.04]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <p className="font-display text-[0.95rem] font-semibold text-ink">{s.title}</p>
                            <span className="text-[0.76rem] text-faint">{s.publisher}</span>
                          </div>
                          {s.note && <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{s.note}</p>}
                          <p className="mt-1.5 break-all text-[0.74rem] text-faint">{s.url}</p>
                          <p className="mt-1 text-[0.74rem] text-faint">Read {s.retrieved}</p>
                        </div>
                        <ExternalLink
                          size={14}
                          className="mt-1 shrink-0 text-faint transition-colors group-hover:text-accent"
                        />
                      </div>
                    </a>
                  ))}
                </Panel>
              </div>
            );
          })}
        </div>
      </section>

      <Panel className={cx('flex gap-3 p-5')}>
        <Info size={17} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="prose-body text-[0.89rem]">
            All three games are recent, and controls change through patches. Where a source contradicts another
            one, this app marks the entry unverified rather than picking a side. The in game controller settings
            screen is always the final word, and every section says so.
          </p>
          <p className="prose-body mt-2 text-[0.89rem]">
            Content is held in a structured database, so a control can be corrected in one place and the
            controller diagram, the search index and the quick controls page all follow.
          </p>
        </div>
      </Panel>
    </div>
  );
}

const EXPLAIN = {
  official: 'Stated by the publisher, in official patch notes, a developer blog or an accessibility page.',
  community:
    'Agreed across several specialist references but never published by the publisher. Accurate in practice, but not from the source.',
  'carried-over':
    'Unchanged from the previous edition as far as anyone has reported, and not confirmed for this one. Very likely right, not certain.',
  unverified:
    'Sources disagree, or only one mentions it. Check this one in the game before relying on it.',
} as const;

function countVerification() {
  const out = { official: 0, community: 0, 'carried-over': 0, unverified: 0 };
  for (const m of ALL_MOVES) out[m.verification] += 1;
  for (const b of ALL_BUTTON_ROLES) out[b.verification] += 1;
  return out;
}

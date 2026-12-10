import { KeyRound, TriangleAlert } from 'lucide-react';
import { GTA6_CHEATS, GTA6_CHEAT_FACTS, GTA6_MODES } from '../content';
import { sourcesFor } from '../content/sources';
import { Link } from '../lib/router';
import { PageHead, Panel, Pill, VerificationBadge } from '../components/ui';

/*
  Cheats, without the sequences.

  The owner's first rule for this app is that it never invents a controller
  combination. Cheat sequences are exactly where that rule bites: references
  disagree on how many are confirmed, on the unlock conditions, and in places
  on the inputs themselves. So this page gives the names, what each one does,
  what it costs, and a link to a list that stays current. Everything here is
  checkable. Nothing here is guessed.
*/

const GROUPS = ['Player', 'Combat', 'Vehicles', 'World'];

export default function Cheats() {
  const sources = sourcesFor(['gta6-cheats-gamesradar', 'gta6-cheats-rarethief']);

  return (
    <div>
      <PageHead
        eyebrow="Grand Theft Auto VI"
        title="Cheats"
        lead="What each cheat does, what turning it on costs you, and why this page does not print the sequences."
      />

      <Panel className="mb-7 flex gap-3 p-5">
        <TriangleAlert size={18} className="mt-0.5 shrink-0 text-warn" />
        <div>
          <p className="text-[0.94rem] font-medium text-ink">No sequences on this page, on purpose</p>
          <p className="prose-body mt-1.5 text-[0.88rem]">
            This app never prints a controller combination it cannot stand behind. GTA VI cheats are the clearest
            case: references disagree on how many are confirmed, on what unlocks them, and on several of the
            sequences themselves. A wrong d-pad sequence is worse than no sequence, so the names and the mechanics
            are here and the current list is one link away.
          </p>
          <p className="prose-body mt-2 text-[0.88rem]">
            The{' '}
            <Link to="/gta6/guides" className="text-accent underline decoration-accent/40">
              guide library
            </Link>{' '}
            has a search that always lands on the current list.
          </p>
        </div>
      </Panel>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-[1.1rem] font-semibold">How cheats work here</h2>
        <Panel className="divide-y divide-line/10">
          {GTA6_CHEAT_FACTS.map((f) => (
            <p key={f} className="prose-body px-5 py-3.5 text-[0.88rem]">
              {f}
            </p>
          ))}
        </Panel>
      </section>

      <section className="mb-8">
        <h2 className="mb-1 font-display text-[1.1rem] font-semibold">The cheats themselves</h2>
        <p className="prose-body mb-4 text-[0.87rem]">
          Reported, grouped, and labelled by how well confirmed each one is.
        </p>
        <div className="space-y-5">
          {GROUPS.map((group) => {
            const items = GTA6_CHEATS.filter((c) => c.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group}>
                <h3 className="mb-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-faint">{group}</h3>
                <Panel className="divide-y divide-line/10">
                  {items.map((c) => (
                    <div key={c.id} className="flex items-start gap-3 px-5 py-4">
                      <KeyRound size={15} className="mt-1 shrink-0 text-faint" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[0.94rem] font-medium text-ink">{c.name}</span>
                          <VerificationBadge level={c.status} compact />
                        </div>
                        <p className="prose-body mt-1 text-[0.87rem]">{c.does}</p>
                        {c.unlock && <p className="mt-1 text-[0.83rem] text-muted">Unlock: {c.unlock}</p>}
                      </div>
                    </div>
                  ))}
                </Panel>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-[1.1rem] font-semibold">Playing the game</h2>
        <div className="space-y-4">
          {GTA6_MODES.map((m) => (
            <Panel key={m.id} className="p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-[1.02rem] font-semibold">{m.title}</h3>
                <VerificationBadge level={m.verification} compact />
              </div>
              <p className="prose-body mt-1.5 text-[0.88rem]">{m.blurb}</p>
              <ul className="mt-3 space-y-2">
                {m.points.map((p) => (
                  <li key={p} className="prose-body flex gap-2.5 text-[0.88rem]">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {m.avoid && (
                <ul className="mt-3 space-y-2">
                  {m.avoid.map((p) => (
                    <li key={p} className="prose-body flex gap-2.5 text-[0.88rem]">
                      <TriangleAlert size={13} className="mt-1 shrink-0 text-warn" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {m.note && (
                <p className="mt-3 rounded-lg border border-line/10 bg-sunken/70 p-3 text-[0.82rem] leading-relaxed text-muted">
                  {m.note}
                </p>
              )}
            </Panel>
          ))}
        </div>
      </section>

      <p className="flex flex-wrap items-center gap-2 text-[0.82rem]">
        <Pill tone="neutral">Sources</Pill>
        {sources.map((s) => (
          <a key={s.id} href={s.url} target="_blank" rel="noreferrer noopener" className="text-muted underline decoration-line/30 hover:text-accent">
            {s.publisher}
          </a>
        ))}
      </p>
    </div>
  );
}

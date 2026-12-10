import { useState } from 'react';
import { Info } from 'lucide-react';
import type { Formation } from '../content/fc27/tactics';
import { FORMATIONS } from '../content/fc27';
import {
  Bullets, DifficultyPill, PageHead, Panel, VerificationBadge, cx,
} from '../components/ui';
import { useRoute } from '../lib/router';

/*
  Brief section 4I. Each formation is drawn from its own position table so the
  shape on screen is the shape the roles describe.
*/

export default function Formations() {
  const route = useRoute();
  const wanted = route.query.get('formation');
  const first = FORMATIONS.find((f) => f.id === wanted) ?? FORMATIONS[0];
  const [active, setActive] = useState<Formation | undefined>(first);

  return (
    <div>
      <PageHead
        eyebrow="EA Sports FC 27"
        title="Formations"
        lead="Six shapes, with the job each position actually does, what the shape gives away, and how to set it up."
      />

      <Panel className="mb-7 flex gap-3 p-5">
        <Info size={17} className="mt-0.5 shrink-0 text-accent" />
        <p className="prose-body text-[0.89rem]">
          Formation availability differs by game mode, and the player instructions offered for a position
          depend on the role assigned to it. Check your own tactics screen before committing to a setup.
        </p>
      </Panel>

      <div className="no-scrollbar -mx-1 mb-7 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {FORMATIONS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active?.id === f.id}
            className={cx(
              'shrink-0 rounded-xl border px-3.5 py-2 font-display text-[0.9rem] font-semibold transition-colors',
              active?.id === f.id
                ? 'border-accent/40 bg-accent/12 text-ink'
                : 'border-line/12 text-muted hover:border-line/25 hover:text-ink',
            )}
          >
            {f.name}
          </button>
        ))}
      </div>

      {active && (
        <div className="grid gap-7 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Panel className="p-4">
              <Pitch formation={active} />
            </Panel>
            <div className="mt-4 flex flex-wrap gap-2">
              <DifficultyPill level={active.difficulty} />
              <VerificationBadge level={active.verification} compact />
            </div>
          </div>

          <div className="min-w-0 space-y-6">
            <div>
              <h2 className="font-display text-[1.5rem] font-semibold">{active.name}</h2>
              {active.aka && active.aka.length > 0 && (
                <p className="mt-1 text-[0.78rem] text-faint">Also called: {active.aka.join(', ')}</p>
              )}
              <p className="prose-body mt-2.5">{active.summary}</p>
              <p className="mt-2 text-[0.84rem] text-muted">{active.shape}</p>
            </div>

            <div>
              <p className="label mb-3">What each position does</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {active.roles.map((r) => (
                  <div key={r.position} className="rounded-xl border border-line/10 bg-sunken/50 p-3.5">
                    <p className="text-[0.86rem] font-semibold text-ink">{r.position}</p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{r.job}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Bullets title="Strengths" items={active.strengths} tone="good" />
              <Bullets title="Weaknesses" items={active.weaknesses} tone="warn" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-accent/18 bg-accent/[0.06] p-4">
                <p className="label mb-1.5 text-accent">Attacking approach</p>
                <p className="prose-body text-[0.86rem]">{active.attacking}</p>
              </div>
              <div className="rounded-xl border border-line/12 bg-sunken/60 p-4">
                <p className="label mb-1.5">Defensive approach</p>
                <p className="prose-body text-[0.86rem]">{active.defending}</p>
              </div>
            </div>

            <Bullets title="Recommended player instructions" items={active.instructions} />
            <Bullets title="Suits you if" items={active.suits} />
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- the pitch */

function Pitch({ formation }: { formation: Formation }) {
  return (
    <svg viewBox="0 0 100 130" role="img" aria-label={`${formation.name} shape`} className="w-full">
      <rect x="0" y="0" width="100" height="130" rx="3" fill="rgb(var(--sunken))" />
      {/* markings */}
      <g stroke="rgb(var(--line) / 0.18)" strokeWidth="0.5" fill="none">
        <rect x="3" y="3" width="94" height="124" rx="1.5" />
        <line x1="3" y1="65" x2="97" y2="65" />
        <circle cx="50" cy="65" r="12" />
        <rect x="27" y="3" width="46" height="18" />
        <rect x="27" y="109" width="46" height="18" />
        <rect x="39" y="3" width="22" height="7" />
        <rect x="39" y="120" width="22" height="7" />
      </g>
      {/* players, with y inverted so 0 is the own goal */}
      {formation.spots.map((s) => {
        const cx100 = s.x;
        const cy = 127 - (s.y / 100) * 124;
        return (
          <g key={`${s.label}-${s.x}-${s.y}`}>
            <circle cx={cx100} cy={cy} r="6.4" fill="rgb(var(--accent) / 0.16)" />
            <circle cx={cx100} cy={cy} r="4.6" fill="rgb(var(--accent))" />
            <text
              x={cx100}
              y={cy + 1.5}
              textAnchor="middle"
              fontSize="3.4"
              fontWeight="700"
              fill="#06080c"
            >
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

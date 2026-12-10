import { useState } from 'react';
import { Check, Info, MapPin } from 'lucide-react';
import type { SettingAdvice } from '../types';
import { SETTING_GROUPS } from '../content';
import { sourcesFor } from '../content/sources';
import { useSaved, actions } from '../lib/store';
import { PageHead, Panel, Pill, VerificationBadge, cx } from '../components/ui';

/*
  Settings worth changing.

  Each row is a checkbox, because the point of this page is to work through it
  once with the console in front of you and then never think about it again.
  Ticks are stored alongside completed tutorials, under the same key.
*/

function Row({ item }: { item: SettingAdvice }) {
  const saved = useSaved();
  const key = `setting:${item.id}`;
  const done = saved.completed.includes(key);
  const [open, setOpen] = useState(false);
  const sources = sourcesFor(item.sources);

  return (
    <div className={cx('border-t border-line/10 first:border-t-0', done && 'bg-good/[0.04]')}>
      <div className="flex items-start gap-3 p-4">
        <button
          type="button"
          onClick={() => actions.toggleCompleted(key)}
          aria-pressed={done}
          title={done ? 'Mark as not done' : 'Mark as done'}
          className={cx(
            'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border transition-colors',
            done ? 'border-good bg-good text-bg' : 'border-line/25 text-transparent hover:border-accent',
          )}
        >
          <Check size={13} strokeWidth={3} />
        </button>

        <div className="min-w-0 flex-1">
          <button type="button" onClick={() => setOpen((v) => !v)} className="block w-full text-left">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-[0.94rem] font-medium text-ink">{item.setting}</span>
              <Pill tone="neutral">{item.group}</Pill>
              <VerificationBadge level={item.verification} compact />
            </span>
            <span className="mt-1 block text-[0.88rem] font-medium text-accent">{item.advice}</span>
          </button>

          {open && (
            <div className="mt-3 space-y-3">
              <p className="flex items-start gap-2 text-[0.84rem] text-muted">
                <MapPin size={14} className="mt-0.5 shrink-0 text-faint" />
                <span>{item.where}</span>
              </p>
              <p className="prose-body text-[0.87rem]">{item.why}</p>
              {item.note && (
                <p className="flex items-start gap-2 rounded-lg border border-line/10 bg-sunken/70 p-3 text-[0.82rem] leading-relaxed text-muted">
                  <Info size={14} className="mt-0.5 shrink-0 text-warn" />
                  <span>{item.note}</span>
                </p>
              )}
              {sources.length > 0 && (
                <p className="flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem]">
                  {sources.map((s) => (
                    <a key={s.id} href={s.url} target="_blank" rel="noreferrer noopener" className="text-muted underline decoration-line/30 hover:text-accent">
                      {s.publisher}
                    </a>
                  ))}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SettingsGroup({ id }: { id: string }) {
  const group = SETTING_GROUPS.find((g) => g.id === id);
  if (!group) return null;
  const saved = useSaved();
  const done = group.items.filter((i) => saved.completed.includes(`setting:${i.id}`)).length;

  return (
    <div>
      <PageHead
        eyebrow="Settings"
        title={group.title}
        lead={group.blurb}
        aside={
          <Pill tone={done === group.items.length ? 'good' : 'neutral'}>
            {done} of {group.items.length} done
          </Pill>
        }
      />
      <Panel className="overflow-hidden">
        {group.items.map((i) => (
          <Row key={i.id} item={i} />
        ))}
      </Panel>
      <p className="prose-body mt-5 text-[0.84rem]">
        Nothing here reads your hardware. Where a setting depends on what your screen or your ears can actually do,
        the advice says to check and decide rather than pretending to know.
      </p>
    </div>
  );
}

export default function SettingsAll() {
  const saved = useSaved();
  const all = SETTING_GROUPS.flatMap((g) => g.items);
  const done = all.filter((i) => saved.completed.includes(`setting:${i.id}`)).length;

  return (
    <div>
      <PageHead
        eyebrow="Settings"
        title="Settings worth changing"
        lead="One pass through this page, with the console in front of you, is worth more than any tutorial in the app."
        aside={
          <Pill tone={done === all.length ? 'good' : 'neutral'}>
            {done} of {all.length} done
          </Pill>
        }
      />
      <div className="space-y-6">
        {SETTING_GROUPS.map((g) => (
          <section key={g.id}>
            <h2 className="mb-2 font-display text-[1.1rem] font-semibold">{g.title}</h2>
            <p className="prose-body mb-3 text-[0.87rem]">{g.blurb}</p>
            <Panel className="overflow-hidden">
              {g.items.map((i) => (
                <Row key={i.id} item={i} />
              ))}
            </Panel>
          </section>
        ))}
      </div>
    </div>
  );
}

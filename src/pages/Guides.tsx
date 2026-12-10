import { useMemo, useState } from 'react';
import { ExternalLink, Search as SearchIcon, Youtube } from 'lucide-react';
import type { GameId, LinkSection } from '../types';
import { linksForGame } from '../content';
import { icon as resolveIcon } from '../lib/icons';
import { PageHead, Panel, Pill, cx } from '../components/ui';

/*
  The guide library.

  This is the owner's own vault note, brought into the app and kept in the
  same shape. A live link is a search rather than a fixed page, which is the
  whole point: the games patch, and a search is always current.
*/

const ACCESS_LABEL = { free: 'Free', 'partly-free': 'Partly free', paid: 'Paid' } as const;

function LinkRow({ link }: { link: LinkSection['links'][number] }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer noopener"
      className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-sunken/70"
    >
      <span className="mt-0.5 shrink-0 text-faint transition-colors group-hover:text-accent">
        {link.live ? <Youtube size={15} /> : <ExternalLink size={14} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[0.92rem] font-medium text-ink group-hover:text-accent">{link.title}</span>
          {link.live && <Pill tone="accent">Always current</Pill>}
          {link.access !== 'free' && <Pill tone="warn">{ACCESS_LABEL[link.access]}</Pill>}
        </span>
        <span className="prose-body mt-0.5 block text-[0.84rem]">{link.what}</span>
      </span>
    </a>
  );
}

export default function Guides({ game, title, lead }: { game: GameId | 'ps5'; title: string; lead: string }) {
  const sections = useMemo(() => linksForGame(game), [game]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(sections[0]?.id ?? null);

  const needle = q.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!needle) return sections;
    return sections
      .map((s) => ({ ...s, links: s.links.filter((l) => `${l.title} ${l.what}`.toLowerCase().includes(needle)) }))
      .filter((s) => s.links.length > 0);
  }, [sections, needle]);

  const total = sections.reduce((n, s) => n + s.links.length, 0);

  return (
    <div>
      <PageHead eyebrow="Guide library" title={title} lead={lead} />

      <Panel className="mb-6 p-4">
        <p className="prose-body text-[0.86rem]">
          Every tutorial in this app is written out and verified. These are the places to go beyond it: a video for
          the thing you want to see done, a database the app cannot hold, or the current meta after a patch. Links
          marked Always current are searches rather than fixed pages, so they never go out of date.
        </p>
      </Panel>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <label className="flex min-w-[14rem] flex-1 items-center gap-2 rounded-xl border border-line/12 bg-surface px-3 py-2.5">
          <SearchIcon size={15} className="shrink-0 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter these links"
            className="w-full bg-transparent text-[0.9rem] outline-none placeholder:text-faint"
          />
        </label>
        <Pill tone="neutral">{total} links</Pill>
        <Pill tone="neutral">{sections.length} topics</Pill>
      </div>

      <div className="space-y-3">
        {filtered.map((s) => {
          const Icon = resolveIcon(s.icon);
          const isOpen = needle.length > 0 || open === s.id;
          return (
            <Panel key={s.id} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(isOpen && !needle ? null : s.id)}
                className="flex w-full items-start gap-4 p-5 text-left"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent">
                  <Icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[1.02rem] font-semibold">{s.title}</span>
                    <Pill tone="neutral">{s.links.length}</Pill>
                  </span>
                  <span className="prose-body mt-1 block text-[0.86rem]">{s.blurb}</span>
                </span>
              </button>
              {isOpen && (
                <div className={cx('border-t border-line/10 p-2')}>
                  {s.links.map((l) => (
                    <LinkRow key={l.url} link={l} />
                  ))}
                </div>
              )}
            </Panel>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="prose-body py-10 text-center text-[0.9rem]">Nothing here matches that.</p>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Check, Download, Monitor, RefreshCw, Smartphone, Tablet, TriangleAlert, WifiOff,
} from 'lucide-react';
import { checkForUpdate, updateNow, useUpdate } from '../lib/update';
import { TOTALS } from '../content';
import { Button, PageHead, Panel, Pill } from '../components/ui';
import Logo from '../components/Logo';

/*
  Version reconciliation, in the owner's own words.

  Running against published, side by side, with a button that forces the
  update through when the automatic one did not take.
*/

function when(iso: string | null): string {
  if (!iso) return 'not yet';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'unknown';
  return d.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
}

const STATUS = {
  unknown: { label: 'Not checked yet', tone: 'neutral', Icon: RefreshCw },
  checking: { label: 'Checking', tone: 'neutral', Icon: RefreshCw },
  current: { label: 'Up to date', tone: 'good', Icon: Check },
  outdated: { label: 'Update available', tone: 'warn', Icon: Download },
  offline: { label: 'Could not reach the server', tone: 'neutral', Icon: WifiOff },
} as const;

export default function Version() {
  const u = useUpdate();
  const [busy, setBusy] = useState(false);
  const s = STATUS[u.status];
  const matches = u.published !== null && u.published === u.running;

  useEffect(() => {
    void checkForUpdate();
  }, []);

  return (
    <div>
      <PageHead
        eyebrow="About"
        title="Version"
        lead="What is running on this device, what is published, and whether the two agree."
      />

      <Panel className="mb-6 p-6">
        <div className="flex flex-wrap items-center gap-4">
          <Logo size={52} className="shrink-0 rounded-[0.8rem]" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-semibold">Saphal PS5</p>
            <p className="prose-body mt-0.5 text-[0.88rem]">
              {TOTALS.moves} tutorials, {TOTALS.drills} drills, {TOTALS.links} curated links and{' '}
              {TOTALS.settings} settings.
            </p>
          </div>
          <Pill tone={s.tone}>
            <s.Icon size={12} className={u.status === 'checking' ? 'animate-spin' : undefined} />
            {s.label}
          </Pill>
        </div>
      </Panel>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <Panel className="p-5">
          <p className="label mb-2">Running on this device</p>
          <p className="font-display text-2xl font-semibold tabular-nums">v{u.running}</p>
          <p className="prose-body mt-1 text-[0.84rem]">Built {when(u.builtAt)}</p>
        </Panel>
        <Panel className="p-5">
          <p className="label mb-2">Published on the server</p>
          <p className="font-display text-2xl font-semibold tabular-nums">
            {u.published ? `v${u.published}` : 'unknown'}
          </p>
          <p className="prose-body mt-1 text-[0.84rem]">
            {u.publishedAt ? `Built ${when(u.publishedAt)}` : 'No answer from the server yet'}
          </p>
        </Panel>
      </div>

      <Panel className="mb-6 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[0.95rem] font-medium text-ink">
              {u.status === 'outdated'
                ? 'A newer build is published'
                : matches
                  ? 'The two match'
                  : 'Reconciliation'}
            </p>
            <p className="prose-body mt-1 text-[0.87rem]">
              {u.status === 'outdated'
                ? 'The app updates itself on its own, usually the next time you open it. If it has not, press Update now: it clears the cached copy and loads the published build.'
                : matches
                  ? 'The version running here and the version published are the same. Nothing to do.'
                  : u.status === 'offline'
                    ? 'The server could not be reached, so there is nothing to compare against. The app itself works offline, so this is not a problem unless it persists.'
                    : 'Checking what is published.'}
            </p>
            <p className="prose-body mt-2 text-[0.82rem]">Last checked: {when(u.checkedAt)}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="ghost"
              onClick={() => {
                setBusy(true);
                void checkForUpdate().finally(() => setBusy(false));
              }}
              disabled={busy || u.status === 'checking'}
            >
              <RefreshCw size={14} className={busy || u.status === 'checking' ? 'animate-spin' : undefined} />
              Check again
            </Button>
            <Button
              variant="solid"
              onClick={() => {
                setBusy(true);
                void updateNow();
              }}
              disabled={busy}
            >
              <Download size={14} />
              Update now
            </Button>
          </div>
        </div>
      </Panel>

      {u.status === 'outdated' && (
        <Panel className="mb-6 flex gap-3 p-5">
          <TriangleAlert size={17} className="mt-0.5 shrink-0 text-warn" />
          <p className="prose-body text-[0.88rem]">
            Your saved tutorials, completed lessons and setup notes are kept separately from the app itself, so an
            update never touches them.
          </p>
        </Panel>
      )}

      <section className="mb-6">
        <h2 className="mb-3 font-display text-[1.1rem] font-semibold">Installing it</h2>
        <Panel className="divide-y divide-line/10">
          <Row
            Icon={Monitor}
            title="MacBook Pro"
            body="Open the app in Safari or Chrome, then File, Add to Dock in Safari, or the install icon in the Chrome address bar. It opens in its own window with no browser chrome."
          />
          <Row
            Icon={Tablet}
            title="iPad Pro"
            body="Open it in Safari, press Share, then Add to Home Screen. It runs full screen with the same icon."
          />
          <Row
            Icon={Smartphone}
            title="iPhone and the Samsung"
            body="Safari on the iPhone: Share, then Add to Home Screen. Chrome on the Samsung: the menu, then Install app or Add to home screen."
          />
        </Panel>
        <p className="prose-body mt-3 text-[0.84rem]">
          Installed, it opens from cache and works with no connection at all. Only the update check needs the
          network, and it fails quietly when there is none.
        </p>
      </section>

      <p className="prose-body text-[0.82rem]">
        {u.installed
          ? 'Offline support is active on this device.'
          : 'Offline support activates once the app is served from a web address rather than opened from a file.'}
      </p>
    </div>
  );
}

function Row({
  Icon,
  title,
  body,
}: {
  Icon: typeof Monitor;
  title: string;
  body: string;
}) {
  return (
    <div className="flex items-start gap-3 p-5">
      <Icon size={17} className="mt-0.5 shrink-0 text-accent" />
      <div>
        <p className="text-[0.94rem] font-medium text-ink">{title}</p>
        <p className="prose-body mt-1 text-[0.87rem]">{body}</p>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  Check, Download, Monitor, RefreshCw, Smartphone, Tablet, TriangleAlert, WifiOff,
} from 'lucide-react';
import { checkForUpdate, updateNow, useUpdate } from '../lib/update';
import { TOTALS } from '../content';
import { Button, PageHead, Panel, Pill, cx } from '../components/ui';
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

/* One side of the reconciliation: the number, when it was built, and the
   change it came from, so a version can be matched to a specific edit. */
function ReconRow({
  label,
  version,
  built,
  commit,
  note,
}: {
  label: string;
  version: string;
  built: string;
  commit: string | null;
  note: string | null;
}) {
  return (
    <div className="border-b border-line/10 px-5 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="label">{label}</p>
        <p className="font-display text-2xl font-semibold tabular-nums">{version}</p>
      </div>
      <p className="prose-body mt-1 text-[0.84rem]">Built {built}</p>
      {note && (
        <p className="prose-body mt-1 text-[0.84rem]">
          {commit && <code className="font-mono text-[0.9em] text-faint">{commit}</code>}
          {commit ? ' ' : ''}
          {note}
        </p>
      )}
    </div>
  );
}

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

      {/*
        Laid out as a reconciliation rather than two numbers side by side:
        what is here, what is there, and the difference between them, which
        is the line that actually answers the question.
      */}
      <Panel className="mb-6 overflow-hidden">
        <div className="border-b border-line/10 px-5 py-3">
          <p className="label">Reconciliation</p>
        </div>
        <ReconRow
          label="Running on this device"
          version={`v${u.running}`}
          built={when(u.builtAt)}
          commit={u.commit}
          note={u.note}
        />
        <ReconRow
          label="Published on the server"
          version={u.published ? `v${u.published}` : 'unknown'}
          built={u.publishedAt ? when(u.publishedAt) : 'no answer from the server yet'}
          commit={u.publishedCommit}
          note={u.publishedNote}
        />
        <div
          className={cx(
            'flex flex-wrap items-center justify-between gap-3 px-5 py-4',
            matches ? 'bg-good/[0.06]' : u.status === 'outdated' ? 'bg-warn/[0.07]' : undefined,
          )}
        >
          <p className="label">Difference</p>
          <p
            className={cx(
              'font-display text-[1.05rem] font-semibold',
              matches ? 'text-good' : u.status === 'outdated' ? 'text-warn' : 'text-muted',
            )}
          >
            {u.published === null
              ? 'nothing to compare yet'
              : matches
                ? 'none, the two agree'
                : `v${u.running} here against v${u.published} published`}
          </p>
        </div>
      </Panel>

      {u.applying && (
        <Panel className="mb-6 border-accent/30 p-5">
          <p className="text-[0.95rem] font-medium text-ink">Updating now</p>
          <p className="prose-body mt-1 text-[0.87rem]">
            A newer build was published, so the app is loading it. This takes a second and puts
            you back on this page.
          </p>
        </Panel>
      )}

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

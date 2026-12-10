import { ArrowRight, Download, Gamepad2, Library, Search, SlidersHorizontal, Star, Target, TrendingUp, Zap } from 'lucide-react';
import { FC27_SECTIONS, GAMES } from '../content/games';
import { ALL_MOVES, TOTALS, movesForGame } from '../content';
import { MOVE_BY_ID } from '../content';
import { icon as resolveIcon } from '../lib/icons';
import { Link } from '../lib/router';
import { useSaved } from '../lib/store';
import { Meter, Panel, Pill, cx } from '../components/ui';

/*
  The dashboard. FC 27 takes the largest slot because it is the game being
  learned seriously; the other two sit beside each other beneath it.
*/

export default function Home() {
  const saved = useSaved();
  const fc27 = GAMES.find((g) => g.id === 'fc27');
  const others = GAMES.filter((g) => g.id !== 'fc27');

  const fc27Moves = movesForGame('fc27');
  const fc27Done = fc27Moves.filter((m) => saved.completed.includes(m.id)).length;
  const totalDone = saved.completed.length;

  const recentFavourites = saved.favourites
    .slice(-4)
    .reverse()
    .map((id) => MOVE_BY_ID.get(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div>
      <header className="mb-9">
        <p className="label mb-2">PlayStation 5 command centre</p>
        <h1 className="text-[2.3rem] font-semibold leading-[1.08] sm:text-[3rem]">Saphal PS5</h1>
        <p className="prose-body mt-3 max-w-2xl text-[1.04rem]">
          Every control, tutorial and tactic for the three games on this console, with the controller
          sequence shown on a real DualSense rather than written out and left there.
        </p>
      </header>

      {/* ----------------------------------------------------- primary game */}
      {fc27 && (
        <Link
          to="/fc27"
          className="group mb-6 block overflow-hidden rounded-xl2 border border-line/12 bg-raised transition-colors hover:border-accent/35"
          data-game="fc27"
        >
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(120% 90% at 8% 0%, rgb(var(--accent) / 0.22), transparent 58%), radial-gradient(90% 80% at 100% 100%, rgb(var(--accent) / 0.1), transparent 60%)',
              }}
              aria-hidden
            />
            <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_17rem]">
              <div className="min-w-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Pill tone="accent">Primary focus</Pill>
                  <span className="text-[0.78rem] text-faint">
                    {fc27.publisher}, {fc27.released}
                  </span>
                </div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-tight sm:text-[2.3rem]">
                  {fc27.title}
                </h2>
                <p className="prose-body mt-2.5 max-w-xl text-[0.97rem]">{fc27.tagline}</p>

                <div className="mt-6 grid gap-1.5 sm:grid-cols-2">
                  {FC27_SECTIONS.map((s) => {
                    const Icon = resolveIcon(s.icon);
                    return (
                      <span
                        key={s.id}
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.84rem] text-muted transition-colors group-hover:text-ink/90"
                      >
                        <Icon size={14} className="shrink-0 text-accent/80" />
                        <span className="leading-snug">{s.title}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 lg:border-l lg:border-line/10 lg:pl-8">
                <div>
                  <Meter value={fc27Done} total={fc27Moves.length} label="Tutorials learned" />
                  <p className="mt-4 text-[0.8rem] leading-relaxed text-faint">
                    {fc27Moves.length} tutorials across ten sections, from the controller diagram to the
                    practice centre.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-medium text-accent">
                  Open the coach
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* ------------------------------------------------------ other games */}
      <div className="mb-10 grid gap-5 md:grid-cols-2">
        {others.map((game) => {
          const count = movesForGame(game.id).length;
          const done = movesForGame(game.id).filter((m) => saved.completed.includes(m.id)).length;
          return (
            <Link
              key={game.id}
              to={`/${game.id}`}
              data-game={game.id}
              className="group relative overflow-hidden rounded-xl2 border border-line/12 bg-surface p-6 transition-colors hover:border-accent/35"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background: 'radial-gradient(110% 80% at 100% 0%, rgb(var(--accent) / 0.16), transparent 62%)',
                }}
                aria-hidden
              />
              <div className="relative">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[0.76rem] text-faint">{game.released}</span>
                  <Gamepad2 size={16} className="text-accent/70" />
                </div>
                <h3 className="font-display text-[1.3rem] font-semibold leading-snug">{game.title}</h3>
                <p className="prose-body mt-2 text-[0.9rem]">{game.tagline}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-[0.78rem] text-muted">
                    {done} of {count} learned
                  </span>
                  <ArrowRight size={15} className="text-accent transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ----------------------------------------------------------- strips */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="p-6">
          <TrendingUp size={17} className="mb-3 text-accent" />
          <p className="font-display text-[1.05rem] font-semibold">Progress</p>
          <p className="prose-body mt-1.5 text-[0.86rem]">
            {totalDone} of {TOTALS.lessons} lessons marked as learned, across all three games.
          </p>
          <div className="mt-4">
            <Meter value={totalDone} total={TOTALS.lessons} />
          </div>
          <Link to="/progress" className="link mt-4 inline-block text-[0.84rem]">
            Open the tracker
          </Link>
        </Panel>

        <Panel className="p-6">
          <Star size={17} className="mb-3 text-accent" />
          <p className="font-display text-[1.05rem] font-semibold">Saved</p>
          {recentFavourites.length === 0 ? (
            <p className="prose-body mt-1.5 text-[0.86rem]">
              Nothing saved yet. The star on any tutorial keeps it here, which is useful for the two or three
              things you are working on this week.
            </p>
          ) : (
            <ul className="mt-2.5 space-y-1.5">
              {recentFavourites.map((m) => (
                <li key={m.id}>
                  <Link
                    to={`/${m.game === 'fc27' ? 'fc27' : m.game}/${m.section}?move=${m.id}`}
                    className="block text-[0.86rem] leading-snug text-muted transition-colors hover:text-ink"
                  >
                    {m.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link to="/saved" className="link mt-4 inline-block text-[0.84rem]">
            All saved tutorials
          </Link>
        </Panel>

        <Panel className="p-6">
          <Zap size={17} className="mb-3 text-accent" />
          <p className="font-display text-[1.05rem] font-semibold">While you play</p>
          <p className="prose-body mt-1.5 text-[0.86rem]">
            Quick controls is a single page of the inputs that matter, built to be glanced at mid match
            rather than read.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/quick"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line/14 px-2.5 py-1.5 text-[0.8rem] text-ink transition-colors hover:border-accent/30"
            >
              <Zap size={13} /> Quick controls
            </Link>
            <Link
              to="/search"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line/14 px-2.5 py-1.5 text-[0.8rem] text-ink transition-colors hover:border-accent/30"
            >
              <Search size={13} /> Ask a question
            </Link>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Shortcut
          to="/settings"
          Icon={SlidersHorizontal}
          title="Settings worth changing"
          body="Console, screen and all three games. One pass through it is worth more than any tutorial here."
        />
        <Shortcut
          to="/fc27/guides"
          Icon={Library}
          title="Guide library"
          body="Your own link library from the vault, by topic, pointing at whatever is current for this patch."
        />
        <Shortcut
          to="/version"
          Icon={Download}
          title="Version"
          body="What is running here against what is published, and the button that forces an update through."
        />
      </div>

      <p className={cx('mt-10 text-[0.78rem] text-faint')}>
        <Target size={12} className="mr-1.5 inline" aria-hidden />
        {ALL_MOVES.length} tutorials, {TOTALS.buttonRoles} per button guides, {TOTALS.drills} practice drills,{' '}
        {TOTALS.links} curated links, {TOTALS.settings} settings.
        Every entry carries where its information came from.
      </p>
    </div>
  );
}


/*
  The small cards under the fold. Same shape as the game cards above, half
  the weight, so the eye reaches the games first.
*/
function Shortcut({
  to,
  Icon,
  title,
  body,
}: {
  to: string;
  Icon: typeof Zap;
  title: string;
  body: string;
}) {
  return (
    <Link
      to={to}
      className="group rounded-xl2 border border-line/12 bg-surface p-5 transition-colors hover:border-accent/35"
    >
      <Icon size={16} className="mb-3 text-accent" />
      <p className="font-display text-[1rem] font-semibold group-hover:text-accent">{title}</p>
      <p className="prose-body mt-1.5 text-[0.85rem]">{body}</p>
    </Link>
  );
}

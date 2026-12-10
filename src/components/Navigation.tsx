import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUp } from 'lucide-react';
import { GAMES } from '../content/games';
import { Link, useRoute } from '../lib/router';
import { cx } from './ui';

/*
  Getting back, and getting around a long page.

  Installed on a phone there is no browser chrome, so there is no back
  arrow and no scrollbar to drag. Everything here is the app supplying what
  the browser would have.
*/

/* ------------------------------------------------------------------ back */

/*
  Where this page goes back to, and what to call it.

  Deliberately the page above rather than wherever you happened to come
  from. A control that reads "FC 27" and sometimes lands somewhere else is
  worse than no control, and the system back gesture still does history.
*/
function backTarget(parts: string[]): { to: string; label: string } | null {
  if (parts.length === 0) return null;
  const game = GAMES.find((g) => g.id === parts[0]);
  if (game && parts.length > 1) return { to: `/${game.id}`, label: game.shortTitle };
  return { to: '/', label: 'Dashboard' };
}

export function BackBar() {
  const route = useRoute();
  const target = backTarget(route.parts);
  if (!target) return null;
  return (
    <Link
      to={target.to}
      className="mb-5 inline-flex items-center gap-1.5 rounded-lg border border-line/12 py-1.5 pl-2 pr-3 text-[0.82rem] font-medium text-muted transition-colors hover:border-accent/35 hover:text-ink"
      aria-label={`Back to ${target.label}`}
    >
      <ArrowLeft size={15} className="shrink-0" />
      {target.label}
    </Link>
  );
}

/* ---------------------------------------------------------------- scroll */

/*
  How far down the page you are, as a line under the header, and a way back
  to the top once you are far enough down for it to be a nuisance.

  Measured off the document rather than a container, because the whole page
  scrolls. Passive listeners, and the work is one division, so this costs
  nothing on a long tutorial.
*/
export function ScrollTools() {
  const [progress, setProgress] = useState(0);
  const [deep, setDeep] = useState(false);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = document.documentElement;
      const scrollable = el.scrollHeight - el.clientHeight;
      const y = window.scrollY;
      setProgress(scrollable > 40 ? Math.min(1, Math.max(0, y / scrollable)) : 0);
      setDeep(y > 700);
    };
    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/*
        Pinned to the very top of the window rather than to the header, which
        scrolls under it. A line across the top is read without being looked
        at, which is the point of it on a long section.
      */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-accent/70 transition-[width] duration-75 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to the top of the page"
        className={cx(
          'pad-safe-b fixed bottom-5 right-5 z-40 rounded-full border border-line/14 bg-raised p-3 text-muted shadow-lg transition-all hover:border-accent/40 hover:text-ink',
          deep ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
        )}
      >
        <ArrowUp size={17} />
      </button>
    </>
  );
}

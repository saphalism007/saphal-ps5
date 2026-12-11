import { Suspense, lazy, useEffect } from 'react';
import type { GameId } from './types';
import Layout from './components/Layout';
import { Link, useRoute, useScrollReset } from './lib/router';
import { page } from './lib/lazy';
import { EmptyState, PageHead } from './components/ui';
import PageBoundary from './components/PageBoundary';

import Home from './pages/Home';
import GameHub from './pages/GameHub';
import Controller from './pages/Controller';
import MoveSection from './pages/MoveSection';
const Skills = lazy(page(() => import('./pages/Skills')));
const Tactics = lazy(page(() => import('./pages/Tactics')));
const Formations = lazy(page(() => import('./pages/Formations')));
const Training = lazy(page(() => import('./pages/Training')));
const Search = lazy(page(() => import('./pages/Search')));
const QuickControls = lazy(page(() => import('./pages/QuickControls')));
const Setup = lazy(page(() => import('./pages/Setup')));
const ProgressPage = lazy(page(() => import('./pages/Progress')));
const Saved = lazy(page(() => import('./pages/Progress').then((m) => ({ default: m.Saved }))));
const Sources = lazy(page(() => import('./pages/Sources')));
const Guides = lazy(page(() => import('./pages/Guides')));
const SettingsAll = lazy(page(() => import('./pages/Settings')));
const SettingsGroup = lazy(page(() => import('./pages/Settings').then((m) => ({ default: m.SettingsGroup }))));
const Cheats = lazy(page(() => import('./pages/Cheats')));
const Version = lazy(page(() => import('./pages/Version')));
const TestMe = lazy(page(() => import('./pages/TestMe')));
const CheatSheet = lazy(page(() => import('./pages/CheatSheet')));
const Gta6Story = lazy(page(() => import('./pages/Story').then((m) => ({ default: m.Gta6Story }))));
const Mw4Campaign = lazy(page(() => import('./pages/Story')));
const ConsolePage = lazy(page(() => import('./pages/Console')));

import {
  ATTACKING, CELEBRATIONS, DEFENDING, DEFENDING_MISTAKES, DRIBBLING, FC27_DRILLS,
  FC27_PATHS, GOALKEEPING, PASSING, SET_PIECES, SHOOTING,
} from './content/fc27';
import { GTA6_MOVES } from './content/gta6';
import { GTA6_EXTRA_MOVES } from './content/gta6-extra';
import { MW4_DRILLS, MW4_LAYOUT_NOTE, MW4_MOVES } from './content/mw4';
import { FC27_SECTIONS, GAME_BY_ID } from './content/games';
import DefendingMistakes from './components/DefendingMistakes';

const GAME_IDS: GameId[] = ['fc27', 'gta6', 'mw4'];

/* Route segments whose tab name is not just the segment with a capital on it. */
const TAB_NAMES: Record<string, string> = {
  ps5: 'The console',
  cheatsheet: 'Cheat sheet',
  setpieces: 'Set pieces',
  onfoot: 'On foot',
  test: 'Test me',
  story: 'The story',
  campaign: 'The campaign',
  quick: 'Quick controls',
};

function tabName(part: string): string {
  return TAB_NAMES[part] ?? titleCase(part);
}

export default function App() {
  const route = useRoute();
  useScrollReset(route.path);

  useEffect(() => {
    const game = GAME_IDS.includes(route.parts[0] as GameId) ? route.parts[0] : null;
    const section = route.parts[1];
    const title = game
      ? `${GAME_BY_ID.get(game as GameId)?.shortTitle ?? ''}${section ? ` ${tabName(section)}` : ''} | Saphal PS5`
      : route.parts[0]
        ? `${tabName(route.parts[0])} | Saphal PS5`
        : 'Saphal PS5';
    document.title = title;
  }, [route.path]);

  return (
    <Layout>
      <PageBoundary routeKey={route.parts.join('/')}>
        <Suspense fallback={<PageSkeleton />}>{render(route.parts)}</Suspense>
      </PageBoundary>
    </Layout>
  );
}

function render(parts: string[]): React.ReactNode {
  const [first, second] = parts;

  if (!first) return <Home />;

  switch (first) {
    case 'search':
      return <Search />;
    case 'quick':
      return <QuickControls />;
    case 'setup':
      return <Setup />;
    case 'progress':
      return <ProgressPage />;
    case 'saved':
      return <Saved />;
    case 'sources':
      return <Sources />;
    case 'settings':
      return <SettingsAll />;
    case 'version':
      return <Version />;
    case 'ps5':
      return <ConsolePage />;
    case 'guides':
      return (
        <Guides
          game="ps5"
          title="PlayStation 5 and your setup"
          lead="The console, the controller and the screen. Most of the performance people pay for is lost in these menus."
        />
      );
    case 'fc27':
      return second ? fc27Section(second) : <GameHub game="fc27" />;
    case 'gta6':
      return second ? gta6Section(second) : <GameHub game="gta6" />;
    case 'mw4':
      return second ? mw4Section(second) : <GameHub game="mw4" />;
    default:
      return <NotFound />;
  }
}

/* ------------------------------------------------------------------- FC 27 */

function fc27Section(section: string): React.ReactNode {
  const meta = FC27_SECTIONS.find((s) => s.id === section);
  const head = { eyebrow: 'EA Sports FC 27', title: meta?.title ?? titleCase(section), lead: meta?.blurb };

  switch (section) {
    case 'controller':
      return <Controller game="fc27" />;
    case 'attacking':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={ATTACKING}
          note="Three of these commands are new in FC 27 and come straight from EA's own gameplay notes: the triggered curved run, Pass and Follow, and attacker avoidance at corners. Those three are marked Official."
        />
      );
    case 'passing':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={PASSING}
          lead="Every pass in the game, what makes it different from the one next to it, and when it is the right choice. Work through this one in order."
        />
      );
    case 'dribbling':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={DRIBBLING}
          note="These beat a defender with control rather than with a trick, which is why they work far more often than a skill move does. Nothing here is in EA's notes for this edition, so it is marked as carried over."
        />
      );
    case 'shooting':
      return <MoveSection game="fc27" {...head} moves={SHOOTING} />;
    case 'goalkeeping':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={GOALKEEPING}
          note="EA publishes no goalkeeper reference. References agree on rushing out and disagree on which stick moves the keeper manually and on the catch and punch buttons, so those two entries are marked Unverified. Your own controls screen settles both."
        />
      );
    case 'celebrations':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={CELEBRATIONS}
          note="The common celebrations are agreed across every reference. The rarer ones are not, and the in game celebration menu lists the exact input for your controller, which is the final word."
        />
      );
    case 'guides':
      return (
        <Guides
          game="fc27"
          title="FC 27 guide library"
          lead="Your own link library from the Saphal Knowledge Universe vault, brought into the app and kept in the same shape."
        />
      );
    case 'settings':
      return <SettingsGroup id="fc27" />;
    case 'defending':
      return (
        <MoveSection game="fc27" {...head} moves={DEFENDING}>
          <DefendingMistakes mistakes={DEFENDING_MISTAKES} />
        </MoveSection>
      );
    case 'skills':
      return <Skills />;
    case 'setpieces':
      return (
        <MoveSection
          game="fc27"
          {...head}
          moves={SET_PIECES}
          note="Corners and defensive free kicks were reworked in FC 27 and those entries come from EA's notes. Penalties were not covered, so they are marked as carried over from the previous edition."
        />
      );
    case 'tactics':
      return <Tactics />;
    case 'formations':
      return <Formations />;
    case 'test':
      return <TestMe game="fc27" />;
    case 'cheatsheet':
      return <CheatSheet game="fc27" />;
    case 'training':
      return (
        <Training
          game="fc27"
          eyebrow="EA Sports FC 27"
          drills={FC27_DRILLS}
          paths={FC27_PATHS}
          lead="Drills with a measurable target, and four paths that take the sections in a sensible order."
        />
      );
    default:
      return <NotFound />;
  }
}

/* ------------------------------------------------------------------ GTA VI */

function gta6Section(section: string): React.ReactNode {
  const by = (s: string) => GTA6_MOVES.filter((m) => m.section === s);
  const note =
    'Rockstar does not publish a controls reference, so nothing in the GTA VI section is marked Official. Where specialist references disagree, the entry is marked Unverified rather than guessed at. Settings, Control Scheme in the game is the final word.';

  switch (section) {
    case 'controller':
      return <Controller game="gta6" />;
    case 'onfoot':
      return (
        <MoveSection
          game="gta6"
          eyebrow="Grand Theft Auto VI"
          title="On foot"
          lead="Moving, climbing, melee and the stealth that most missions reward."
          moves={by('onfoot')}
          note={note}
        />
      );
    case 'driving':
      return (
        <MoveSection
          game="gta6"
          eyebrow="Grand Theft Auto VI"
          title="Driving"
          lead="Handling, handbrake turns, shooting from a vehicle and getting in and out of one."
          moves={by('driving')}
          note={note}
        />
      );
    case 'combat':
      return (
        <MoveSection
          game="gta6"
          eyebrow="Grand Theft Auto VI"
          title="Combat"
          lead="Aiming, cover and weapon handling."
          moves={by('combat')}
          note={note}
        />
      );
    case 'police':
      return (
        <MoveSection
          game="gta6"
          eyebrow="Grand Theft Auto VI"
          title="Police and escape"
          lead="Breaking line of sight, changing vehicle, and why outrunning them rarely works."
          moves={by('police')}
          note={note}
        />
      );
    case 'missions':
      return (
        <MoveSection
          game="gta6"
          eyebrow="Grand Theft Auto VI"
          title="Missions and the world"
          lead="Preparing properly, going for full completion, and exploring without losing an evening to it."
          moves={GTA6_EXTRA_MOVES}
          note={note}
        />
      );
    case 'story':
      return <Gta6Story />;
    case 'test':
      return <TestMe game="gta6" />;
    case 'cheatsheet':
      return <CheatSheet game="gta6" />;
    case 'cheats':
      return <Cheats />;
    case 'guides':
      return (
        <Guides
          game="gta6"
          title="GTA VI guide library"
          lead="Walkthroughs, money, collectibles and secrets. The game is new, so almost everything worth knowing is still being found."
        />
      );
    case 'settings':
      return <SettingsGroup id="gta6" />;
    default:
      return <NotFound />;
  }
}

/* ---------------------------------------------------------- Modern Warfare */

function mw4Section(section: string): React.ReactNode {
  const by = (s: string) => MW4_MOVES.filter((m) => m.section === s);

  switch (section) {
    case 'controller':
      return <Controller game="mw4" />;
    case 'shooting':
      return (
        <MoveSection
          game="mw4"
          eyebrow="Modern Warfare 4"
          title="Aiming and shooting"
          lead="Sights, recoil control, reloading and the weapon swap that wins fights you would otherwise lose."
          moves={by('shooting')}
          note={MW4_LAYOUT_NOTE}
        />
      );
    case 'movement':
      return (
        <MoveSection
          game="mw4"
          eyebrow="Modern Warfare 4"
          title="Movement"
          lead="Sprinting, sliding, stance and mantling, and when each one is actually worth doing."
          moves={by('movement')}
          note={MW4_LAYOUT_NOTE}
        />
      );
    case 'equipment':
      return (
        <MoveSection
          game="mw4"
          eyebrow="Modern Warfare 4"
          title="Equipment"
          lead="Lethals, tacticals and killstreaks, and the timing that makes them matter."
          moves={by('equipment')}
          note={MW4_LAYOUT_NOTE}
        />
      );
    case 'campaign':
      return <Mw4Campaign />;
    case 'test':
      return <TestMe game="mw4" />;
    case 'cheatsheet':
      return <CheatSheet game="mw4" />;
    case 'loadouts':
      return (
        <div>
          <MoveSection
            game="mw4"
            eyebrow="Modern Warfare 4"
            title="Loadouts and practice"
            lead="Attachments, sensitivity and map awareness, then the drills that turn them into habits."
            moves={by('loadouts')}
            note={MW4_LAYOUT_NOTE}
          />
          <div className="mt-12 border-t border-line/10 pt-10">
            <Training game="mw4" title="Practice drills" drills={MW4_DRILLS} paths={[]} lead="One rule per match. That is how a habit forms." />
          </div>
        </div>
      );
    case 'guides':
      return (
        <Guides
          game="mw4"
          title="Modern Warfare 4 guide library"
          lead="Aim, movement, maps, camos and the current meta. Patch notes matter more here than in any other game you play."
        />
      );
    case 'settings':
      return <SettingsGroup id="mw4" />;
    default:
      return <NotFound />;
  }
}

/* ------------------------------------------------------------------ helpers */

/*
  Shown while a split off page loads. Shaped like a page head rather than a
  spinner, so the layout does not jump when the real page arrives.
*/
function PageSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden>
      <div className="mb-3 h-3 w-24 rounded bg-line/10" />
      <div className="mb-4 h-9 w-2/3 max-w-sm rounded bg-line/10" />
      <div className="mb-10 h-4 w-full max-w-xl rounded bg-line/[0.07]" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-28 rounded-xl2 bg-line/[0.06]" />
        <div className="h-28 rounded-xl2 bg-line/[0.06]" />
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <PageHead title="Nothing here" />
      <EmptyState
        title="That page does not exist"
        blurb="The address may be out of date, or mistyped."
        action={
          <Link to="/" className="link text-[0.86rem]">
            Back to the dashboard
          </Link>
        }
      />
    </div>
  );
}

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

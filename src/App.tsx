import { useEffect } from 'react';
import type { GameId } from './types';
import Layout from './components/Layout';
import { Link, useRoute, useScrollReset } from './lib/router';
import { EmptyState, PageHead } from './components/ui';

import Home from './pages/Home';
import GameHub from './pages/GameHub';
import Controller from './pages/Controller';
import MoveSection from './pages/MoveSection';
import Skills from './pages/Skills';
import Tactics from './pages/Tactics';
import Formations from './pages/Formations';
import Training from './pages/Training';
import Search from './pages/Search';
import QuickControls from './pages/QuickControls';
import Setup from './pages/Setup';
import ProgressPage, { Saved } from './pages/Progress';
import Sources from './pages/Sources';

import {
  ATTACKING, DEFENDING, DEFENDING_MISTAKES, FC27_DRILLS, FC27_PATHS, PASSING,
  SET_PIECES, SHOOTING,
} from './content/fc27';
import { GTA6_MOVES } from './content/gta6';
import { MW4_DRILLS, MW4_LAYOUT_NOTE, MW4_MOVES } from './content/mw4';
import { FC27_SECTIONS, GAME_BY_ID } from './content/games';
import DefendingMistakes from './components/DefendingMistakes';

const GAME_IDS: GameId[] = ['fc27', 'gta6', 'mw4'];

export default function App() {
  const route = useRoute();
  useScrollReset(route.path);

  useEffect(() => {
    const game = GAME_IDS.includes(route.parts[0] as GameId) ? route.parts[0] : null;
    const section = route.parts[1];
    const title = game
      ? `${GAME_BY_ID.get(game as GameId)?.shortTitle ?? ''}${section ? ` ${titleCase(section)}` : ''} | Saphal PS5`
      : route.parts[0]
        ? `${titleCase(route.parts[0])} | Saphal PS5`
        : 'Saphal PS5';
    document.title = title;
  }, [route.path]);

  return <Layout>{render(route.parts)}</Layout>;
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
    case 'shooting':
      return <MoveSection game="fc27" {...head} moves={SHOOTING} />;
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
    case 'loadouts':
      return (
        <div>
          <MoveSection
            game="mw4"
            eyebrow="Modern Warfare 4"
            title="Loadouts and settings"
            lead="Attachments, sensitivity and map awareness, then the drills that turn them into habits."
            moves={by('loadouts')}
            note={MW4_LAYOUT_NOTE}
          />
          <div className="mt-12 border-t border-line/10 pt-10">
            <Training game="mw4" title="Practice drills" drills={MW4_DRILLS} paths={[]} lead="One rule per match. That is how a habit forms." />
          </div>
        </div>
      );
    default:
      return <NotFound />;
  }
}

/* ------------------------------------------------------------------ helpers */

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

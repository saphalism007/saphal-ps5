import { ArrowRight, Info } from 'lucide-react';
import type { GameId } from '../types';
import { FC27_SECTIONS, GAME_BY_ID } from '../content/games';
import { ALL_BUTTON_ROLES, drillsForGame, movesForGame } from '../content';
import { icon as resolveIcon } from '../lib/icons';
import { Link } from '../lib/router';
import { useSaved } from '../lib/store';
import { Meter, PageHead, Panel, Pill, cx } from '../components/ui';

/*
  A game's front page. FC 27 has ten named sections of its own; the other two
  games have a smaller set derived from their content.
*/

const OTHER_SECTIONS: Record<string, { id: string; title: string; blurb: string; icon: string }[]> = {
  gta6: [
    { id: 'controller', title: 'Controller guide', blurb: 'Every button, on foot, driving and in a firefight.', icon: 'Gamepad2' },
    { id: 'onfoot', title: 'On foot', blurb: 'Moving, climbing, melee and staying unseen.', icon: 'Footprints' },
    { id: 'driving', title: 'Driving', blurb: 'Handling, handbrake turns and shooting from a vehicle.', icon: 'Car' },
    { id: 'combat', title: 'Combat', blurb: 'Aiming, cover and weapon handling.', icon: 'Crosshair' },
    { id: 'police', title: 'Police and escape', blurb: 'Breaking line of sight and losing a wanted level.', icon: 'ShieldAlert' },
    { id: 'missions', title: 'Missions and the world', blurb: 'Preparing properly, full completion, and exploring without wasting hours.', icon: 'ListChecks' },
    { id: 'cheats', title: 'Cheats', blurb: 'What each cheat does, what it costs you, and why this page gives no sequences.', icon: 'KeyRound' },
    { id: 'guides', title: 'Guide library', blurb: 'Walkthroughs, money, collectibles and secrets, kept current by search.', icon: 'Library' },
    { id: 'settings', title: 'Settings to use', blurb: 'Control scheme, aiming and sensitivity.', icon: 'SlidersHorizontal' },
    { id: 'story', title: 'The story', blurb: 'Five chapters and every mission, as a checklist. Names stay covered until you ask.', icon: 'ListChecks' },
    { id: 'test', title: 'Test me', blurb: 'The app asks for the input and you answer from memory.', icon: 'Brain' },
    { id: 'cheatsheet', title: 'Cheat sheet', blurb: 'Every control on one page, made to be scanned or printed.', icon: 'FileText' },
  ],
  mw4: [
    { id: 'controller', title: 'Controller guide', blurb: 'Every button on the default layout, with the Tactical differences noted.', icon: 'Gamepad2' },
    { id: 'shooting', title: 'Aiming and shooting', blurb: 'Sights, recoil control, reloading and weapon swaps.', icon: 'Crosshair' },
    { id: 'movement', title: 'Movement', blurb: 'Sprinting, sliding, stance and mantling.', icon: 'Footprints' },
    { id: 'equipment', title: 'Equipment', blurb: 'Lethals, tacticals and killstreaks.', icon: 'Package' },
    { id: 'loadouts', title: 'Loadouts and practice', blurb: 'Attachments, map awareness and the practice drills.', icon: 'Dumbbell' },
    { id: 'guides', title: 'Guide library', blurb: 'Aim, movement, maps, camos and the current meta.', icon: 'Library' },
    { id: 'settings', title: 'Settings to use', blurb: 'Button layout, sensitivity, deadzone, field of view and audio.', icon: 'SlidersHorizontal' },
    { id: 'campaign', title: 'The campaign', blurb: 'All sixteen missions in order, with where each one is set. Names stay covered until you ask.', icon: 'ListChecks' },
    { id: 'test', title: 'Test me', blurb: 'The app asks for the input and you answer from memory.', icon: 'Brain' },
    { id: 'cheatsheet', title: 'Cheat sheet', blurb: 'Every control on one page, made to be scanned or printed.', icon: 'FileText' },
  ],
};

export function sectionsFor(game: GameId) {
  if (game === 'fc27') return FC27_SECTIONS.map(({ id, title, blurb, icon }) => ({ id, title, blurb, icon }));
  return OTHER_SECTIONS[game] ?? [];
}

export default function GameHub({ game }: { game: GameId }) {
  const meta = GAME_BY_ID.get(game);
  const saved = useSaved();
  const moves = movesForGame(game);
  const done = moves.filter((m) => saved.completed.includes(m.id)).length;
  const sections = sectionsFor(game);
  const buttonCount = ALL_BUTTON_ROLES.filter((b) => b.game === game).length;
  const drills = drillsForGame(game).length;

  if (!meta) return null;

  return (
    <div>
      <PageHead
        eyebrow={`${meta.publisher}, ${meta.released}`}
        title={meta.title}
        lead={meta.tagline}
        aside={
          <div className="w-full max-w-xs">
            <Meter value={done} total={moves.length} label="Tutorials learned" />
          </div>
        }
      />

      <div className="mb-7 flex flex-wrap gap-2">
        <Pill tone="neutral">{moves.length} tutorials</Pill>
        <Pill tone="neutral">{buttonCount} per button guides</Pill>
        {drills > 0 && <Pill tone="neutral">{drills} practice drills</Pill>}
        <Pill tone="neutral">{meta.platformNote}</Pill>
      </div>

      {meta.statusNote && (
        <Panel className="mb-8 flex gap-3 p-5">
          <Info size={17} className="mt-0.5 shrink-0 text-accent" />
          <p className="prose-body text-[0.89rem]">{meta.statusNote}</p>
        </Panel>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((s, i) => {
          const Icon = resolveIcon(s.icon);
          const big = game === 'fc27' && i === 0;
          return (
            <Link
              key={s.id}
              to={`/${game}/${s.id}`}
              className={cx(
                'group rounded-xl2 border border-line/12 bg-surface p-5 transition-colors hover:border-accent/35',
                big && 'sm:col-span-2',
              )}
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent">
                  <Icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-[1.06rem] font-semibold">{s.title}</h2>
                    <ArrowRight
                      size={15}
                      className="shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                  <p className="prose-body mt-1.5 text-[0.88rem]">{s.blurb}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

import type { ButtonRole, Drill, LearningPath, Move } from '../types';
import { FC27_BUTTONS, FC27_DRILL_LIST, FC27_MOVES, FC27_PATH_LIST } from './fc27';
import { GTA6_BUTTONS, GTA6_MOVES, GTA6_PENDING } from './gta6';
import { MW4_BUTTONS, MW4_DRILLS, MW4_MOVES, MW4_PENDING } from './mw4';
import { GTA6_CHEATS, GTA6_CHEAT_FACTS, GTA6_EXTRA_MOVES, GTA6_MODES } from './gta6-extra';
import { FC27_LINKS } from './links/fc27';
import { GTA6_LINKS, MW4_LINKS, PS5_LINKS } from './links/others';
import { SETTING_GROUPS } from './settings';
import type { LinkSection } from '../types';

export { GTA6_CHEATS, GTA6_CHEAT_FACTS, GTA6_MODES, SETTING_GROUPS };

/** Every curated link section, keyed by the game it belongs to. */
export const LINK_SECTIONS: LinkSection[] = [...FC27_LINKS, ...GTA6_LINKS, ...MW4_LINKS, ...PS5_LINKS];

export function linksForGame(game: string): LinkSection[] {
  return LINK_SECTIONS.filter((s) => s.game === game);
}

/** How many links the library holds, for the dashboard. */
export const LINK_COUNT = LINK_SECTIONS.reduce((n, s) => n + s.links.length, 0);

/** Every tutorial in the app, across all three games. */
export const ALL_MOVES: Move[] = [...FC27_MOVES, ...GTA6_MOVES, ...GTA6_EXTRA_MOVES, ...MW4_MOVES];

/** Every per button guide entry in the app. */
export const ALL_BUTTON_ROLES: ButtonRole[] = [...FC27_BUTTONS, ...GTA6_BUTTONS, ...MW4_BUTTONS];

export const ALL_DRILLS: Drill[] = [...FC27_DRILL_LIST, ...MW4_DRILLS];
export const ALL_PATHS: LearningPath[] = [...FC27_PATH_LIST];

export const MOVE_BY_ID = new Map(ALL_MOVES.map((m) => [m.id, m]));
export const DRILL_BY_ID = new Map(ALL_DRILLS.map((d) => [d.id, d]));
export const PATH_BY_ID = new Map(ALL_PATHS.map((p) => [p.id, p]));

export function movesForGame(game: string): Move[] {
  return ALL_MOVES.filter((m) => m.game === game);
}

export function buttonRoles(game: string, context?: string): ButtonRole[] {
  return ALL_BUTTON_ROLES.filter((b) => b.game === game && (!context || b.context === context));
}

export function drillsForGame(game: string): Drill[] {
  return ALL_DRILLS.filter((d) => d.game === game);
}

/** Every unconfirmed topic, for the sources page. */
export const PENDING_TOPICS = [
  ...GTA6_PENDING.map((p) => ({ ...p, game: 'gta6' as const })),
  ...MW4_PENDING.map((p) => ({ ...p, game: 'mw4' as const })),
];

/** Counts used by the progress tracker. */
export const TOTALS = {
  moves: ALL_MOVES.length,
  drills: ALL_DRILLS.length,
  buttonRoles: ALL_BUTTON_ROLES.length,
  lessons: ALL_MOVES.length + ALL_DRILLS.length,
  links: LINK_COUNT,
  settings: SETTING_GROUPS.reduce((n, g) => n + g.items.length, 0),
};

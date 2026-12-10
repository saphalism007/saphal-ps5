import type { ModeGuide, Move, Verification } from '../types';

/*
  GTA VI: cheats, missions and the rest of the game.

  On cheats, this app does something unusual: it names them and explains how
  they work, and it does NOT print input sequences. Guides currently disagree
  on how many cheats are confirmed, on their unlock conditions, and in places
  on the sequences themselves. Printing a d-pad sequence that turns out to be
  somebody's guess would be exactly the kind of invention the owner asked this
  app never to do. The names and the mechanics are solid; the sequences are
  one click away in the links section, where they stay current.
*/

const SRC = ['gta6-cheats-gamesradar', 'gta6-cheats-rarethief'];
const CTRL = ['gta6-controls-mobalytics', 'gta6-controls-outsider'];

export type CheatEntry = {
  id: string;
  name: string;
  group: string;
  does: string;
  status: Verification;
  unlock?: string;
};

/** What cheats do, not how to enter them. See the note above. */
export const GTA6_CHEATS: CheatEntry[] = [
  { id: 'cash', name: 'Cash drop', group: 'Player', does: 'Adds a fixed sum of money. Widely reported as 250,000.', status: 'community', unlock: 'Reported as a story progress unlock, though sources differ.' },
  { id: 'focus', name: 'Unlimited focus', group: 'Player', does: 'Removes the drain on the focus or slow motion ability.', status: 'community', unlock: 'Conditions reported inconsistently: story completion in some guides, a kill count in others.' },
  { id: 'armor', name: 'Body armour', group: 'Player', does: 'Refills armour.', status: 'community', unlock: 'One guide reports a workout requirement, others report story progress.' },
  { id: 'heat-up', name: 'Raise wanted level', group: 'Player', does: 'Adds a wanted star.', status: 'community' },
  { id: 'heat-down', name: 'Lower wanted level', group: 'Player', does: 'Removes a wanted star.', status: 'unverified' },
  { id: 'drunk', name: 'Drunk mode', group: 'Player', does: 'The character staggers and the camera swims.', status: 'community' },
  { id: 'max-ammo', name: 'Max ammo', group: 'Combat', does: 'Fills ammunition for carried weapons.', status: 'community' },
  { id: 'infinite-ammo', name: 'Infinite ammo', group: 'Combat', does: 'Stops ammunition being consumed.', status: 'community' },
  { id: 'no-reload', name: 'No reload', group: 'Combat', does: 'Removes the reload animation.', status: 'community' },
  { id: 'attack-force', name: 'Attack force', group: 'Combat', does: 'Turns pedestrians hostile.', status: 'community' },
  { id: 'vehicles', name: 'Vehicle spawns', group: 'Vehicles', does: 'Spawns a specific vehicle beside you. Several are reported, only some are agreed.', status: 'unverified' },
  { id: 'weather', name: 'Weather and time', group: 'World', does: 'Cycles the weather, or moves the clock.', status: 'unverified' },
  { id: 'filters', name: 'Screen filters', group: 'World', does: 'Applies a visual filter over the game.', status: 'unverified' },
];

export const GTA6_CHEAT_FACTS = [
  'Cheats are entered on the d-pad during play, not typed into a console.',
  'A cheat has to be unlocked before it will work, and the unlock conditions are the part guides disagree on most.',
  'Turning a cheat on is reported to disable saving and to block trophies while it is active. Treat any cheat as something you use in a throwaway session, not in your main save.',
  'Cheats do not carry into online play.',
  'The confirmed list is still growing. Counts reported range from about nineteen to twenty four confirmed, out of roughly sixty one in total.',
];

/* -------------------------------------------------------- missions and world */

export const GTA6_EXTRA_MOVES: Move[] = [
  {
    id: 'gta6-mission-approach',
    game: 'gta6', section: 'missions', title: 'Approaching a mission',
    aka: ['mission tips', 'how to do missions'],
    summary:
      'Most failed missions are lost before they start, by arriving with the wrong weapon, no armour and a wanted level.',
    context: 'onFoot',
    inputText: 'Preparation, then the mission marker',
    steps: [
      { buttons: ['l1'], press: 'hold', label: 'Set your weapons first', detail: 'Something close range and something with reach.', holdMs: 1500 },
      { buttons: ['touchpad'], press: 'tap', label: 'Check the map and plan the exit', detail: 'Know where you are going afterwards, not only where you are going now.', holdMs: 1500 },
      { stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' }, label: 'Arrive clean', detail: 'No wanted level, full health, a car you do not mind losing.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'Prepare before you trigger the marker. Once a mission starts you usually cannot restock.',
    whenToUse: ['Every story mission.', 'Anything with a timer or a chase.'],
    mistakes: [
      'Starting a mission with a wanted level already active.',
      'Driving a supercar to something that turns into a shootout.',
      'Never checking what the mission actually asks for before the first checkpoint.',
    ],
    example: 'A mission that ends in a chase: take a fast but sturdy car, full armour, and plan where you will break line of sight.',
    verification: 'community', sources: CTRL,
    note: 'General mission craft rather than GTA VI specifics. Rockstar publishes no mission guidance, and specific walkthroughs go out of date fast, which is what the links section is for.',
    tags: ['gta6', 'missions'],
  },
  {
    id: 'gta6-mission-gold',
    game: 'gta6', section: 'missions', title: 'Going for full completion on a mission',
    aka: ['gold medal', '100 percent', 'mission objectives'],
    summary:
      'Optional objectives are usually shown only after a first attempt, which is why experienced players replay rather than chase them first time.',
    context: 'onFoot',
    inputText: 'Pause menu, mission details',
    steps: [
      { buttons: ['options'], press: 'tap', label: 'Play it once for the story', detail: 'Do not fight the mission and the checklist at the same time.', holdMs: 1500 },
      { buttons: ['touchpad'], press: 'tap', label: 'Then read the objectives', detail: 'Replay with the list in front of you.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    whenToUse: ['If you are completionist about it.', 'Before a mission you already know you will replay.'],
    mistakes: ['Chasing accuracy and time targets on a first run and failing the mission entirely.'],
    verification: 'unverified', sources: CTRL,
    note: 'Whether GTA VI uses the gold medal system from previous Rockstar titles is not confirmed. The principle of replaying for optional objectives holds either way.',
    tags: ['gta6', 'missions'],
  },
  {
    id: 'gta6-world-explore',
    game: 'gta6', section: 'missions', title: 'Exploring without wasting time',
    aka: ['exploration', 'map', 'open world'],
    summary: 'A big map rewards a plan more than it rewards wandering.',
    context: 'driving',
    inputText: 'Touchpad for the map, waypoints before you drive',
    steps: [
      { buttons: ['touchpad'], press: 'tap', label: 'Open the map before you set off', detail: 'Set the waypoint while stationary.', holdMs: 1400 },
      { buttons: ['r2'], press: 'hold', label: 'Drive the route', detail: 'Take the scenic road once, the fast road every time after.', holdMs: 1500 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Between missions.', 'When you want to find things rather than be sent to them.'],
    mistakes: ['Setting waypoints while driving, which is how you end up in the water.'],
    verification: 'community', sources: CTRL,
    tags: ['gta6', 'exploration'],
  },
];

/* ------------------------------------------------------------- mode guides */

export const GTA6_MODES: ModeGuide[] = [
  {
    id: 'gta6-mode-story',
    game: 'gta6',
    title: 'The story',
    blurb: 'The main campaign, and how to get the most out of a first run.',
    points: [
      'Play the first few hours without looking anything up. The game teaches its own systems better than a guide does.',
      'Buy armour before any mission that mentions a meeting, a deal or a delivery.',
      'Keep a cheap, fast, forgettable car for missions. Supercars handle badly in chases through traffic.',
      'Save before anything irreversible. Rockstar games have a long history of choices that close doors.',
    ],
    avoid: [
      'Using cheats in your main save, since they are reported to block saving and trophies while active.',
      'Grinding money before the story opens up the systems that actually pay.',
    ],
    verification: 'community', sources: SRC,
    note: 'General guidance. GTA VI specific mission structure is not documented by Rockstar.',
  },
  {
    id: 'gta6-mode-money',
    game: 'gta6',
    title: 'Money',
    blurb: 'Why this app will not give you a method, and what to do instead.',
    points: [
      'No reliable GTA VI money method is documented well enough to state here as fact.',
      'Methods copied from GTA V are the single most common thing wrong in GTA VI guides right now.',
      'Story progress unlocks the systems that pay properly. Grinding before that is usually wasted time.',
      'The links section points at current videos, which is where this information actually lives while the game is new.',
    ],
    verification: 'unverified', sources: SRC,
    note: 'This entry exists to say clearly that the app does not know, rather than to quietly leave the topic out.',
  },
];

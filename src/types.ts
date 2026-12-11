/*
  Saphal PS5 data model.

  Every tutorial in the app is a `Move`. One shape for all three games means the
  controller simulator, the search index, favourites and progress tracking all
  work without any per game special casing, and a control can be corrected in
  one place when official information changes.
*/

export type GameId = 'fc27' | 'gta6' | 'mw4';

/* ------------------------------------------------------------------ buttons */

/**
 * Every input on a DualSense controller.
 * `l3` and `r3` are the stick CLICKS. `lstick` and `rstick` are stick MOVEMENT.
 * They are separate because FC 27 uses both independently.
 */
export type ButtonId =
  | 'cross'
  | 'circle'
  | 'square'
  | 'triangle'
  | 'l1'
  | 'l2'
  | 'r1'
  | 'r2'
  | 'l3'
  | 'r3'
  | 'lstick'
  | 'rstick'
  | 'dpad-up'
  | 'dpad-down'
  | 'dpad-left'
  | 'dpad-right'
  | 'options'
  | 'create'
  | 'touchpad'
  | 'ps'
  | 'mute';

export type ButtonGroup = 'face' | 'shoulder' | 'trigger' | 'stick' | 'dpad' | 'system';

export type ButtonSpec = {
  id: ButtonId;
  /** Full name as PlayStation writes it. */
  name: string;
  /** Short form for chips and diagrams. */
  short: string;
  group: ButtonGroup;
  /** One line on what this input is, independent of any game. */
  hardware: string;
};

/* ------------------------------------------------------------------- inputs */

export type Direction =
  | 'up'
  | 'up-right'
  | 'right'
  | 'down-right'
  | 'down'
  | 'down-left'
  | 'left'
  | 'up-left'
  | 'neutral';

/** How a stick direction is read. */
export type StickFrame =
  /** Fixed on screen, as the camera sees it. */
  | 'absolute'
  /** Relative to the way the player is facing or running. */
  | 'facing'
  /** Either works. */
  | 'any';

export type Press =
  | 'tap'
  | 'hold'
  | 'double-tap'
  | 'release'
  | 'flick'
  | 'hold-and-move'
  | 'rotate'
  | 'half-circle';

export type StickInput = {
  id: 'lstick' | 'rstick';
  /** One or more directions, in order, for a single step. */
  dirs: Direction[];
  frame?: StickFrame;
  press?: Press;
};

/**
 * One step of an input sequence. A step is what the hands do at one moment:
 * buttons held together, and/or a stick movement.
 */
export type Step = {
  buttons?: ButtonId[];
  press?: Press;
  stick?: StickInput;
  /** Short label shown beside the controller while this step plays. */
  label: string;
  /** One line of explanation for this step. */
  detail?: string;
  /** Pacing hint for the animation, in milliseconds. */
  holdMs?: number;
};

/* ------------------------------------------------------- accuracy and trust */

export type Verification =
  /** Confirmed by PlayStation, EA, Rockstar or Activision material. */
  | 'official'
  /** Agreed across reliable specialist gaming references, not on an official page. */
  | 'community'
  /** Unchanged from the previous edition and not restated for this title. */
  | 'carried-over'
  /** Not confirmed. Shown with a warning and never presented as fact. */
  | 'unverified';

export type SourceKind = 'official' | 'specialist' | 'community';

export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: SourceKind;
  /** ISO date this was read. */
  retrieved: string;
  note?: string;
};

/* -------------------------------------------------------------------- moves */

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type SkillStars = 1 | 2 | 3 | 4 | 5;

/** Which control context an input belongs to. Controls change meaning by context. */
export type ContextId =
  // FC 27
  | 'attacking'
  | 'defending'
  | 'setPiece'
  | 'goalkeeper'
  | 'menu'
  // GTA VI
  | 'onFoot'
  | 'driving'
  | 'combat'
  | 'stealth'
  // Modern Warfare 4
  | 'movement'
  | 'gunplay'
  | 'equipment';

export type Move = {
  id: string;
  game: GameId;
  /** The page this belongs to, for example 'passing' or 'skills'. */
  section: string;
  title: string;
  /** Other names people use, folded into search. */
  aka?: string[];
  summary: string;
  context: ContextId;
  /** The canonical input written out, for example 'L1 + Circle'. */
  inputText: string;
  /** The same input broken into steps, for the controller simulator. */
  steps: Step[];
  difficulty: Difficulty;
  /** Skill moves only. */
  stars?: SkillStars;
  /** Skill moves only: can it be done standing, running, or both. */
  motion?: 'standing' | 'running' | 'both';
  timing?: string;
  positioning?: string;
  whenToUse?: string[];
  mistakes?: string[];
  example?: string;
  beginner?: string;
  advanced?: string;
  /** Ids of other moves that combine naturally with this one. */
  combinesWith?: string[];
  verification: Verification;
  sources?: string[];
  /** Caveat shown in a notice: settings, game mode or skill dependence. */
  note?: string;
  tags?: string[];
};

/* ----------------------------------------------- per button, per game roles */

export type ButtonCombo = {
  with: ButtonId[];
  does: string;
  moveId?: string;
};

/** What one button does, in one game, in one context. */
export type ButtonRole = {
  button: ButtonId;
  game: GameId;
  context: ContextId;
  /** Short role name, for example 'Shoot'. */
  role: string;
  /** What happens when it is pressed. */
  what: string;
  /** How and when to use it. */
  how: string;
  /** Tap, hold or both. */
  press?: Press[];
  combos?: ButtonCombo[];
  beginner?: string;
  advanced?: string;
  examples?: string[];
  verification: Verification;
  /** Caveat shown with this entry, for example a conflicting source. */
  note?: string;
  sources?: string[];
};

/* ---------------------------------------------------- learning and practice */

export type DrillKind = 'passing' | 'shooting' | 'defending' | 'skills' | 'tactics' | 'movement' | 'aim';

export type Drill = {
  id: string;
  game: GameId;
  kind: DrillKind;
  title: string;
  goal: string;
  /** Where in the game to practise, for example 'Practice Arena'. */
  where: string;
  steps: string[];
  /** A measurable target, for example '8 of 10 through balls reach the striker'. */
  target: string;
  minutes: number;
  difficulty: Difficulty;
  /** Moves this drill trains. */
  moveIds?: string[];
};

export type PathStep = {
  id: string;
  title: string;
  blurb: string;
  /** Moves to study, in order. */
  moveIds: string[];
  drillIds?: string[];
};

export type LearningPath = {
  id: string;
  game: GameId;
  title: string;
  level: Difficulty;
  summary: string;
  steps: PathStep[];
};

/* ----------------------------------------------------------- navigation etc */

export type SectionMeta = {
  id: string;
  game: GameId;
  title: string;
  blurb: string;
  /** Lucide icon name, resolved in src/lib/icons.ts. */
  icon: string;
};

export type GameMeta = {
  id: GameId;
  title: string;
  shortTitle: string;
  publisher: string;
  /** Release date as written to the user. */
  released: string;
  platformNote: string;
  tagline: string;
  /** Marks the primary game, which gets the larger slot on the dashboard. */
  primary?: boolean;
  /** Which contexts this game's controller guide offers. */
  contexts: { id: ContextId; title: string; blurb: string }[];
  statusNote?: string;
};

/* -------------------------------------------------------- equipment (setup) */

export type GearField = {
  id: string;
  label: string;
  value: string;
  editable: boolean;
  /*
    Set only where the owner has confirmed the value themselves. An editable
    field may carry a value only with this flag, and the tests enforce it,
    so nothing can quietly appear on this page from reading a photograph.
  */
  confirmed?: true;
  /** Where a confirmed value came from, shown beside it. */
  confirmedFrom?: string;
};

export type GearItem = {
  id: string;
  name: string;
  kind: string;
  /** File names expected under public/photos. Missing files fall back to a placeholder. */
  photos: string[];
  /** Only what can be stated without inventing specifications. */
  fields: GearField[];
  note?: string;
};

/* ------------------------------------------------------- curated link library */

export type Access = 'free' | 'partly-free' | 'paid';

export type GuideLink = {
  title: string;
  what: string;
  access: Access;
  url: string;
  /** Marks a link that always resolves to current videos rather than a fixed page. */
  live?: boolean;
};

export type LinkSection = {
  id: string;
  game: GameId | 'ps5';
  title: string;
  blurb: string;
  icon: string;
  links: GuideLink[];
};

/* ------------------------------------------------------------------ settings */

export type SettingAdvice = {
  id: string;
  group: string;
  /** Where in the menus to find it. */
  where: string;
  setting: string;
  /** What to set it to, or the question to ask yourself. */
  advice: string;
  why: string;
  verification: Verification;
  sources?: string[];
  note?: string;
};

/* --------------------------------------------------------------- mode guides */

export type ModeGuide = {
  id: string;
  game: GameId;
  title: string;
  blurb: string;
  /** Short practical points, in the order they matter. */
  points: string[];
  /** Things that waste time or money. */
  avoid?: string[];
  verification: Verification;
  sources?: string[];
  note?: string;
  links?: GuideLink[];
};

/* ------------------------------------------------------- the console itself */

/**
 * Something about the PS5 as a machine rather than about a game: a setting,
 * a piece of maintenance, a recovery step. Not a `Move`, because there is no
 * controller sequence to play and no difficulty to rate, but it carries the
 * same sourcing because a wrong instruction about storage or Safe Mode costs
 * more than a wrong instruction about a skill move.
 */
export type ConsoleTopic =
  | 'storage'
  | 'power'
  | 'games'
  | 'accessibility'
  | 'fixing';

export type ConsoleTip = {
  id: string;
  topic: ConsoleTopic;
  title: string;
  summary: string;
  /** Where it lives in the console menus, written as the console writes it. */
  where?: string;
  /** The steps, in order, where it is a thing you do rather than a thing to know. */
  steps?: string[];
  /** The facts worth having, one per line. */
  points?: string[];
  /** Shown as a warning. For anything that deletes data or voids a repair. */
  caution?: string;
  verification: Verification;
  sources?: string[];
};

/* ------------------------------------------------------------- story mode */

/**
 * One mission in a game's story. Rockstar publishes no mission list, so this
 * is specialist reporting rather than official material, and it is spoiler
 * material by its nature: the page keeps the names hidden until asked.
 */
export type StoryMission = {
  id: string;
  /** Position in the chapter as you play it, optional missions included,
      so the number against a mission is where it actually falls. */
  n: number;
  title: string;
  /** One line, as plain as possible, without giving away the turn. */
  gist?: string;
  /** Where it is set, where a reference gives it. */
  place?: string;
  /** Not required to finish the story. */
  optional?: boolean;
  /** The name is a spoiler and is held back by the references themselves. */
  hidden?: boolean;
  note?: string;
};

export type StoryChapter = {
  id: string;
  n: number;
  title: string;
  /** Where it is set. Left out by a campaign that is not split by place. */
  place?: string;
  missions: StoryMission[];
  /** Anything that becomes unavailable once the chapter ends. */
  warning?: string;
};

import type { ButtonRole, Drill, Move } from '../types';

/*
  Call of Duty: Modern Warfare 4, PlayStation 5. Released 23 October 2026.

  Everything here describes the DEFAULT PlayStation button layout. Modern
  Warfare has shipped several named layouts for years, and the Tactical layout
  in particular swaps melee and crouch, which changes half of this file. Where
  a control depends on a setting rather than a layout, the entry says so.

  Nothing here is marked Official, because Activision does not publish a
  controls reference page. The mappings are cross checked and the two that
  sources disagree on are marked Unverified.
*/

const SRC = ['cod-blog-mw4-launch', 'mw4-controls-keymap', 'mw4-settings-scuf'];

export const MW4_LAYOUT_NOTE =
  'All controls below use the Default PlayStation layout. Modern Warfare also offers Tactical, which moves melee to Circle and crouch or slide to R3. Tactical is the layout most competitive players use, because it lets you crouch and slide without taking your thumb off the right stick. If you switch, swap Circle and R3 everywhere in this section.';

export const MW4_MOVES: Move[] = [
  /* ------------------------------------------------------------ movement */
  {
    id: 'mw4-move-sprint',
    game: 'mw4', section: 'movement', title: 'Sprint and tactical sprint',
    aka: ['run', 'tac sprint', 'tactical sprint'],
    summary:
      'A normal sprint, and a faster tactical sprint that raises the weapon and costs you the ability to fire quickly.',
    context: 'movement',
    inputText: 'L3 to sprint, L3 again to tactical sprint',
    steps: [
      { buttons: ['l3'], press: 'tap', label: 'Click L3 to sprint', detail: 'Normal sprint. You can still fire fairly quickly out of it.', holdMs: 1400 },
      { buttons: ['l3'], press: 'tap', label: 'Click L3 again for tactical sprint', detail: 'Faster, but the weapon comes up and the time to fire is longer.', holdMs: 1500 },
    ],
    difficulty: 'beginner',
    timing: 'Tactical sprint only in the open, never approaching a corner where somebody may be waiting.',
    positioning: 'Sprint between cover. Walk once you expect contact.',
    whenToUse: ['Crossing open ground.', 'Rotating to an objective.', 'Getting out of a bad position quickly.'],
    mistakes: [
      'Tactical sprinting around corners, which means you are always the slower draw.',
      'Sprinting everywhere, which makes you audible to anyone with a headset.',
    ],
    example: 'Spawning and rotating to B: tactical sprint the open stretch, then walk the last few metres before the door.',
    verification: 'community', sources: SRC,
    note: 'Whether tactical sprint is unlimited or tied to a perk differs between Modern Warfare titles. Check your loadout and the in game movement settings.',
    tags: ['mw4', 'movement'],
  },
  {
    id: 'mw4-move-slide',
    game: 'mw4', section: 'movement', title: 'Slide',
    aka: ['slide', 'slide cancel'],
    summary: 'Sliding while sprinting covers ground fast, drops your profile and makes you an awkward target.',
    context: 'movement',
    inputText: 'Sprint, then Circle',
    steps: [
      { buttons: ['l3'], press: 'tap', label: 'Start sprinting', detail: 'A slide needs momentum.', holdMs: 1300 },
      { buttons: ['circle'], press: 'tap', label: 'Press Circle to slide', detail: 'On the Tactical layout this is R3.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Aim out of the slide', detail: 'Coming up aiming is the point. Sliding without that is just moving.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    timing: 'Slide into cover or across a doorway, not in the open where it slows you down at the end.',
    positioning: 'Towards something solid, so you finish the slide behind it.',
    whenToUse: ['Entering a room.', 'Crossing a sightline quickly.', 'Closing the last few metres of a gunfight.'],
    mistakes: [
      'Sliding in the open, where it leaves you slow and prone at the end.',
      'Sliding without aiming out of it.',
      'Sliding directly at an opponent who is already aiming at the spot.',
    ],
    example: 'Pushing a doorway you know is held: slide across it rather than walking through at head height.',
    verification: 'community', sources: SRC,
    note: 'Slide behaviour, and whether the slide is on tap or hold, is governed by the Slide and Dive setting in the movement options.',
    tags: ['mw4', 'movement', 'advanced'],
  },
  {
    id: 'mw4-move-crouch-prone',
    game: 'mw4', section: 'movement', title: 'Crouch and prone',
    aka: ['crouch', 'prone', 'go flat'],
    summary: 'Lowering your stance to shrink your profile and steady the weapon.',
    context: 'movement',
    inputText: 'Circle to crouch, hold Circle for prone',
    steps: [
      { buttons: ['circle'], press: 'tap', label: 'Tap Circle to crouch', detail: 'Smaller target and steadier aim.', holdMs: 1400 },
      { buttons: ['circle'], press: 'hold', label: 'Hold Circle to go prone', detail: 'Steadiest of all, and very slow to get up from.', holdMs: 1500 },
    ],
    difficulty: 'beginner',
    timing: 'Crouch as you start firing at range, not while you are still moving into position.',
    whenToUse: ['Holding a long sightline.', 'Reducing recoil at range.', 'Breaking an opponent aim as they expect a head height target.'],
    mistakes: ['Going prone in a close quarters fight, where you cannot turn or escape.', 'Crouching in the open, which barely helps.'],
    example: 'Holding a long lane with a rifle: crouch behind cover and the recoil becomes manageable.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'movement'],
  },
  {
    id: 'mw4-move-jump-mantle',
    game: 'mw4', section: 'movement', title: 'Jump, mantle and climb',
    aka: ['jump', 'mantle', 'vault', 'climb'],
    summary: 'Cross jumps, and mantles over or climbs onto anything you are facing.',
    context: 'movement',
    inputText: 'Cross to jump and mantle',
    steps: [
      { buttons: ['cross'], press: 'tap', label: 'Press Cross', detail: 'Against a ledge it mantles instead of jumping.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Aim as you land', detail: 'Mantling leaves you exposed for a moment. Be aiming when you arrive.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Reaching rooftops and windows.', 'Taking a route nobody is watching.', 'Escaping a room with no door option.'],
    mistakes: ['Jump shotting, which spoils your aim more than it helps.', 'Mantling into a room blind.'],
    example: 'A window into the building rather than the door everybody is watching.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'movement'],
  },

  /* ------------------------------------------------------------- shooting */
  {
    id: 'mw4-aim-ads',
    game: 'mw4', section: 'shooting', title: 'Aiming down sights',
    aka: ['ads', 'aim', 'scope in'],
    summary: 'Holding L2 brings up the sights. Accuracy improves substantially, movement slows.',
    context: 'combat',
    inputText: 'Hold L2 to aim, R2 to fire',
    steps: [
      { buttons: ['l2'], press: 'hold', label: 'Hold L2 to aim', detail: 'Hold rather than toggle, unless you have changed the Aim Down Sight Behaviour setting.', holdMs: 1500 },
      { buttons: ['r2'], press: 'hold', label: 'Fire with R2', detail: 'Pull through the trigger rather than tapping at it.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing:
      'Aim before the target appears, not after. Pre aiming the spot you expect somebody to walk into is the single largest improvement most players can make.',
    positioning: 'Centre the reticle at upper chest height along the lane you are watching.',
    whenToUse: ['Any engagement past a few metres.'],
    mistakes: [
      'Aiming after you see the opponent, which loses you the half second that decides the fight.',
      'Aiming at the floor or the sky while moving, so every fight starts with a correction.',
      'Holding fire too long on a weapon whose recoil climbs.',
    ],
    example: 'Walking a corridor: keep the reticle at head height on the far doorway the whole way down it.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'shooting', 'aim'],
  },
  {
    id: 'mw4-aim-hipfire',
    game: 'mw4', section: 'shooting', title: 'Hip fire',
    aka: ['hipfire', 'shoot from the hip'],
    summary: 'Firing without aiming. Faster to start, much less accurate, and correct at very close range.',
    context: 'combat',
    inputText: 'R2 without L2',
    steps: [
      { buttons: ['r2'], press: 'hold', label: 'Fire without aiming', detail: 'No sight delay at all.', holdMs: 1400 },
      { stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' }, label: 'Keep moving while firing', detail: 'Hip fire keeps your full movement speed, which is the real advantage.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'Inside a few metres only, or when somebody appears beside you with no time to aim.',
    whenToUse: ['Point blank surprises.', 'Shotguns and submachine guns at close range.'],
    mistakes: ['Hip firing past close range, where you will lose to anyone aiming.'],
    example: 'Somebody rounds the corner into you: hip fire and strafe rather than spending time raising the sights.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'shooting'],
  },
  {
    id: 'mw4-aim-recoil',
    game: 'mw4', section: 'shooting', title: 'Controlling recoil',
    aka: ['recoil', 'spray control', 'recoil pattern'],
    summary:
      'Pulling the right stick against the weapon climb, and breaking long bursts into short ones. Technique rather than a button.',
    context: 'combat',
    inputText: 'Right stick down against the climb, short bursts with R2',
    steps: [
      { buttons: ['r2'], press: 'hold', label: 'Fire a short burst', detail: 'Four to six rounds, not the whole magazine.', holdMs: 1400 },
      { stick: { id: 'rstick', dirs: ['down'], frame: 'absolute' }, label: 'Pull down gently against the climb', detail: 'A small, steady pull. Over correcting drops your shots low.', holdMs: 1500 },
      { buttons: ['r2'], press: 'tap', label: 'Release, reset, fire again', detail: 'A brief pause lets the weapon settle back to centre.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Burst at range. Hold the trigger only at close range where spread does not matter.',
    positioning: 'Crouching or behind cover reduces the climb further.',
    whenToUse: ['Every automatic weapon past short range.'],
    mistakes: [
      'Holding the trigger from full magazine to empty.',
      'Fighting the recoil hard, which overshoots in the other direction.',
      'Learning one weapon pattern and assuming the next weapon climbs the same way.',
    ],
    example: 'A rifle fight across a long lane: three bursts of five with a beat between them beats one long spray.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'shooting', 'aim'],
  },
  {
    id: 'mw4-aim-reload',
    game: 'mw4', section: 'shooting', title: 'Reloading well',
    aka: ['reload', 'reload cancel'],
    summary: 'Square reloads. When you reload matters more than how fast the animation is.',
    context: 'combat',
    inputText: 'Square to reload',
    steps: [
      { buttons: ['square'], press: 'tap', label: 'Press Square to reload', detail: 'Do it behind cover, never in a sightline.', holdMs: 1400 },
      { buttons: ['triangle'], press: 'tap', label: 'Or switch weapons instead', detail: 'Switching is usually faster than reloading mid fight.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'Reload after a fight ends, not when the magazine runs dry during the next one.',
    whenToUse: ['Every time you break contact.'],
    mistakes: ['Reloading in the open.', 'Reloading when switching to your secondary would have been quicker.'],
    example: 'You win a fight with four rounds left: step behind cover and reload before moving on, every time.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'shooting'],
  },
  {
    id: 'mw4-aim-weapon-switch',
    game: 'mw4', section: 'shooting', title: 'Switching weapons',
    aka: ['swap weapon', 'secondary'],
    summary: 'Triangle swaps to your secondary, which is almost always faster than reloading mid fight.',
    context: 'combat',
    inputText: 'Triangle to switch',
    steps: [
      { buttons: ['triangle'], press: 'tap', label: 'Press Triangle', detail: 'Faster than a reload on most weapon pairs.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'The moment the primary runs dry in a fight you are winning.',
    whenToUse: ['Mid fight when empty.', 'Switching to a pistol in close quarters.'],
    mistakes: ['Reloading instead, and losing a fight you were ahead in.'],
    example: 'Rifle empty with an opponent still up: switch to the pistol and finish rather than reloading.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'shooting'],
  },
  {
    id: 'mw4-aim-melee',
    game: 'mw4', section: 'shooting', title: 'Melee',
    aka: ['knife', 'punch', 'melee'],
    summary: 'A close range strike. On the Default layout this is R3, which is why many players move to Tactical.',
    context: 'combat',
    inputText: 'R3 to melee',
    steps: [
      { buttons: ['r3'], press: 'tap', label: 'Click R3 to melee', detail: 'On the Tactical layout this is Circle.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Point blank, where firing would be slower.', 'Finishing an opponent who is nearly down.'],
    mistakes: ['Reaching for melee at any range where shooting would work.', 'Melee against somebody already aiming at you.'],
    example: 'You round a corner into somebody at arm length: melee is faster than raising the weapon.',
    verification: 'community', sources: SRC,
    note: 'Melee is R3 on Default and Circle on Tactical. Clicking the right stick also nudges your aim, which is the main argument for the Tactical layout.',
    tags: ['mw4', 'combat'],
  },

  /* ------------------------------------------------------------ equipment */
  {
    id: 'mw4-equip-lethal',
    game: 'mw4', section: 'equipment', title: 'Lethal equipment',
    aka: ['grenade', 'frag', 'semtex', 'lethal'],
    summary: 'R1 throws your lethal. Cooking and bouncing it matters more than the throw itself.',
    context: 'combat',
    inputText: 'R1 to throw lethal',
    steps: [
      { buttons: ['r1'], press: 'hold', label: 'Hold R1 to ready the throw', detail: 'An arc appears. Holding also cooks a fragmentation grenade.', holdMs: 1500 },
      { stick: { id: 'rstick', dirs: ['up'], frame: 'absolute' }, label: 'Aim the arc', detail: 'Aim at the ceiling or wall to bounce it round a corner.', holdMs: 1400 },
      { buttons: ['r1'], press: 'tap', label: 'Release to throw', detail: 'Short throws into rooms, long arcs onto objectives.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Throw into a room before you enter it, not after you have been shot at from inside.',
    whenToUse: ['Clearing a room you intend to take.', 'An objective being held by several opponents.', 'Denying a sniper position.'],
    mistakes: ['Throwing straight at a wall in front of you.', 'Holding a cooked grenade too long.'],
    example: 'Before pushing a hardpoint, bounce a grenade off the back wall so it lands behind their cover.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'equipment'],
  },
  {
    id: 'mw4-equip-tactical',
    game: 'mw4', section: 'equipment', title: 'Tactical equipment',
    aka: ['flash', 'stun', 'smoke', 'tactical'],
    summary: 'L1 throws your tactical. Flashes and stuns win more fights than lethals do.',
    context: 'combat',
    inputText: 'L1 to throw tactical',
    steps: [
      { buttons: ['l1'], press: 'hold', label: 'Hold L1 to aim', detail: 'Same arc as the lethal.', holdMs: 1400 },
      { buttons: ['l1'], press: 'tap', label: 'Release to throw', detail: 'Then move in immediately. The window is short.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Push in aiming', detail: 'A flash is only useful if you follow it.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    timing: 'Throw and move at once. Waiting wastes it.',
    whenToUse: ['Taking a held room.', 'Pushing an objective.', 'Smoke to cross an open sightline.'],
    mistakes: ['Flashing a room and then waiting outside until it wears off.', 'Flashing yourself by throwing short.'],
    example: 'Stun through the doorway, then enter aiming at the two positions you expect somebody to be standing in.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'equipment'],
  },
  {
    id: 'mw4-equip-killstreak',
    game: 'mw4', section: 'equipment', title: 'Killstreaks',
    aka: ['streaks', 'scorestreaks', 'uav'],
    summary: 'The d-pad calls in earned streaks. Calling them at the right moment is most of their value.',
    context: 'combat',
    inputText: 'D-pad to call in a streak',
    steps: [
      { buttons: ['dpad-up'], press: 'tap', label: 'Press the d-pad direction for the streak', detail: 'Each slot sits on its own direction.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Place it where it matters', detail: 'Over the objective, not over your own spawn.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Call a reconnaissance streak before a push, not while you are already in a fight.',
    whenToUse: ['Before a push onto an objective.', 'When the enemy has clustered somewhere.'],
    mistakes: [
      'Dying with streaks unused.',
      'Calling one in the middle of a gunfight.',
      'Stacking several at once rather than spacing them.',
    ],
    example: 'Earn a reconnaissance streak, call it before pushing B, and use the information rather than running in anyway.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'equipment', 'strategy'],
  },

  /* ------------------------------------------------------------- loadouts */
  {
    id: 'mw4-load-attachments',
    game: 'mw4', section: 'loadouts', title: 'Choosing attachments',
    aka: ['attachments', 'gunsmith', 'build'],
    summary:
      'Five slots, every one a trade. Pick the two or three statistics that match how you actually play rather than copying a build.',
    context: 'menu',
    inputText: 'Gunsmith, from the loadout screen',
    steps: [
      { buttons: ['touchpad'], press: 'tap', label: 'Open the loadout screen', detail: 'Then the weapon, then Gunsmith.', holdMs: 1400 },
      { stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' }, label: 'Work through the slots', detail: 'Read what each attachment costs, not only what it gives.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    whenToUse: ['Before a session, not during one.'],
    mistakes: [
      'Stacking recoil control until the weapon handles like a brick.',
      'Copying a build without knowing which two statistics it is actually buying.',
      'Changing five things at once, so you cannot tell what helped.',
    ],
    example:
      'If you lose most fights at mid range, buy recoil control and aim stability. If you lose them at close range, buy handling and aim speed instead.',
    verification: 'community', sources: SRC,
    note: 'The exact attachment list and statistic names for MW4 change with updates. Treat the principle as stable and the specific attachments as something to check in game.',
    tags: ['mw4', 'loadout'],
  },
  {
    id: 'mw4-load-sensitivity',
    game: 'mw4', section: 'loadouts', title: 'Sensitivity and aim settings',
    aka: ['sensitivity', 'aim assist', 'response curve', 'dead zone'],
    summary:
      'The settings that decide whether your aim is yours or the controller fighting you. Worth more time than most players give them.',
    context: 'menu',
    inputText: 'Options, Settings, Controller',
    steps: [
      { buttons: ['options'], press: 'tap', label: 'Open Settings, then Controller', detail: 'Sensitivity, aim response curve, dead zones and aim assist all live here.', holdMs: 1500 },
      { stick: { id: 'rstick', dirs: ['right'], frame: 'absolute' }, label: 'Change one thing, then play', detail: 'A session per change. Changing several at once tells you nothing.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    whenToUse: ['Early on, then rarely.'],
    mistakes: [
      'Running a high sensitivity because somebody good does. If you overshoot every target, it is too high.',
      'Changing settings after every bad match.',
      'Leaving a large stick dead zone on a controller that does not need one.',
    ],
    example:
      'If you consistently overshoot, drop the sensitivity a step and play a full session before judging it. Most players aim better slower than they expect.',
    verification: 'community', sources: SRC,
    note:
      'Default sensitivity values and the available aim assist options vary by title and by update. The names above are from MW4 settings as reported at launch. Your own menu is the authority.',
    tags: ['mw4', 'settings', 'aim'],
  },
  {
    id: 'mw4-load-map-awareness',
    game: 'mw4', section: 'loadouts', title: 'Map awareness',
    aka: ['map', 'minimap', 'rotations', 'spawns'],
    summary:
      'Knowing where people are before you see them. The skill that separates players with the same aim.',
    context: 'combat',
    inputText: 'No button. Reading the minimap and listening.',
    steps: [
      { stick: { id: 'rstick', dirs: ['left'], frame: 'absolute' }, label: 'Glance at the minimap between fights', detail: 'Not during one. Between.', holdMs: 1500 },
      { buttons: ['l2'], press: 'hold', label: 'Pre aim the lane the information points at', detail: 'Information is only worth something if it changes where your reticle is.', holdMs: 1500 },
    ],
    difficulty: 'advanced',
    timing: 'Check the map as you reload or rotate, which is dead time anyway.',
    positioning: 'Hold angles that cover the direction the map says people are coming from.',
    whenToUse: ['Constantly, in every mode.'],
    mistakes: [
      'Playing with headphones off, which gives away most of the available information.',
      'Reading the minimap and then walking the same route anyway.',
      'Pushing into a fight on an objective your team has already lost.',
    ],
    example:
      'The minimap shows two opponents in the east building. Rotate west rather than walking into the lane they are holding.',
    verification: 'community', sources: SRC,
    tags: ['mw4', 'strategy'],
  },
];

/* ---------------------------------------------------------- button roles */

export const MW4_BUTTONS: ButtonRole[] = [
  {
    button: 'l2', game: 'mw4', context: 'combat', role: 'Aim down sights',
    what: 'Raises the weapon sights. Accuracy improves sharply and you move more slowly.',
    how: 'Hold it. Be aiming before the target appears rather than after.',
    press: ['hold'],
    beginner: 'Pre aim the places people walk into. This matters more than reaction time.',
    advanced: 'The Aim Down Sight Behaviour setting can change this to a toggle if you prefer.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'r2', game: 'mw4', context: 'combat', role: 'Fire',
    what: 'Fires the weapon.',
    how: 'Short bursts past close range. Continuous fire only up close.',
    press: ['tap', 'hold'],
    beginner: 'Four to six rounds, pause, repeat. Far more accurate than one long spray.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'l1', game: 'mw4', context: 'combat', role: 'Tactical equipment',
    what: 'Throws a flash, stun, smoke or whatever tactical you have equipped.',
    how: 'Throw and push in the same movement.',
    press: ['tap', 'hold'],
    beginner: 'A stun followed immediately by a push wins more fights than a grenade does.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'r1', game: 'mw4', context: 'combat', role: 'Lethal equipment',
    what: 'Throws your lethal. Holding shows the arc and cooks a fragmentation grenade.',
    how: 'Bounce it off a wall or ceiling to get it behind cover.',
    press: ['tap', 'hold'],
    beginner: 'Aim slightly above where you want it to land. The arc drops more than it looks.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'square', game: 'mw4', context: 'combat', role: 'Reload and interact',
    what: 'Reloads the weapon, and picks things up or uses objects when you are beside them.',
    how: 'Reload behind cover, between fights.',
    press: ['tap', 'hold'],
    beginner: 'Reload every single time a fight ends, not when you next run dry.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'triangle', game: 'mw4', context: 'combat', role: 'Switch weapon',
    what: 'Swaps between primary and secondary.',
    how: 'Switch instead of reloading when a fight is still live.',
    press: ['tap', 'hold'],
    beginner: 'Switching is faster than reloading on nearly every weapon pair.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'cross', game: 'mw4', context: 'movement', role: 'Jump and mantle',
    what: 'Jumps, and mantles or climbs when you are facing something you can get over.',
    how: 'Approach the ledge straight on.',
    press: ['tap'],
    beginner: 'Jumping during a gunfight spoils your aim more than it helps you survive.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'circle', game: 'mw4', context: 'movement', role: 'Crouch, slide and prone',
    what: 'Tapped it crouches, tapped while sprinting it slides, held it goes prone.',
    how: 'Slide towards cover, so you finish behind something.',
    press: ['tap', 'hold'],
    beginner: 'On the Tactical layout this moves to R3, and melee moves here.',
    advanced: 'Slide and dive behaviour is set in the movement options, not fixed by the layout.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'l3', game: 'mw4', context: 'movement', role: 'Sprint',
    what: 'Clicked once it sprints, clicked again it tactical sprints.',
    how: 'Normal sprint near corners. Tactical sprint only in the open.',
    press: ['tap'],
    beginner: 'Tactical sprint takes longer to fire out of. That delay loses close fights.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'r3', game: 'mw4', context: 'combat', role: 'Melee',
    what: 'A close range strike on the Default layout.',
    how: 'Point blank only.',
    press: ['tap'],
    beginner: 'Clicking the right stick moves your aim, which is why many players switch to the Tactical layout.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'lstick', game: 'mw4', context: 'movement', role: 'Move and strafe',
    what: 'Movement, including the side to side strafing that makes you hard to hit.',
    how: 'Keep moving laterally while you fire at close range.',
    press: ['hold'],
    beginner: 'Standing still in a gunfight is the most common way to lose one.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'rstick', game: 'mw4', context: 'combat', role: 'Aim',
    what: 'Camera and aim.',
    how: 'Small corrections. Large sweeps overshoot.',
    press: ['hold'],
    beginner: 'If you consistently fly past your target, your sensitivity is too high.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'dpad-up', game: 'mw4', context: 'combat', role: 'Killstreak slot',
    what: 'Calls in an earned streak. Each slot sits on a d-pad direction.',
    how: 'Call reconnaissance before a push, not during a fight.',
    press: ['tap'],
    beginner: 'Dying with unused streaks is wasted score. Use them as you earn them.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'dpad-down', game: 'mw4', context: 'combat', role: 'Killstreak slot, or field upgrade',
    what: 'The second streak slot in most layouts.',
    how: 'Learn which of your three slots sits on which direction before the match.',
    press: ['tap'],
    beginner: 'Set your streaks in the same order every time so the directions become automatic.',
    verification: 'unverified', sources: SRC,
    note: 'Sources disagree on which d-pad directions carry streaks against field upgrades in MW4. Check the controller settings screen.',
  },
  {
    button: 'options', game: 'mw4', context: 'menu', role: 'Settings',
    what: 'Opens the menu, including Controller settings where the layout and sensitivity live.',
    how: 'This is where you confirm every control in this section.',
    press: ['tap'],
    beginner: 'Settings, Controller shows your actual layout. If this app and the game disagree, the game is right.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'touchpad', game: 'mw4', context: 'menu', role: 'Scoreboard and loadouts',
    what: 'Opens the scoreboard, and the loadout screen at a spawn.',
    how: 'Check the scoreboard between lives rather than mid fight.',
    press: ['tap'],
    beginner: 'Change your loadout when the one you have keeps losing the same kind of fight.',
    verification: 'community', sources: SRC,
  },
];

/* ------------------------------------------------------------------ drills */

export const MW4_DRILLS: Drill[] = [
  {
    id: 'mw4-drill-preaim',
    game: 'mw4', kind: 'aim', difficulty: 'intermediate', title: 'Pre aim every corner',
    goal: 'Make having the reticle already in the right place your default rather than something you remember to do.',
    where: 'Any multiplayer match. One rule only, for the whole match.',
    steps: [
      'Before you move down any lane, put the reticle at head height on the far end of it.',
      'As you approach a corner, move the reticle to where a head will appear, not the floor.',
      'Do not change anything else about how you play.',
    ],
    target: 'A full match where you cannot remember a single fight that started with your aim in the wrong place.',
    moveIds: ['mw4-aim-ads', 'mw4-load-map-awareness'],
    minutes: 12,
  },
  {
    id: 'mw4-drill-burst',
    game: 'mw4', kind: 'aim', difficulty: 'intermediate', title: 'Burst discipline',
    goal: 'Break the habit of holding the trigger from full to empty.',
    where: 'An automatic rifle, any mode.',
    steps: [
      'Fire only in bursts of five rounds for a whole match.',
      'Pause long enough between bursts that the sights settle.',
      'At close range you may hold the trigger. Past that, bursts only.',
    ],
    target: 'Noticeably more of your mid range fights won than the match before.',
    moveIds: ['mw4-aim-recoil'],
    minutes: 12,
  },
  {
    id: 'mw4-drill-reload',
    game: 'mw4', kind: 'shooting', difficulty: 'beginner', title: 'Reload after every fight',
    goal: 'Never start a fight with a half empty magazine again.',
    where: 'Any mode.',
    steps: [
      'Win a fight, step behind cover, reload. Every time, without exception.',
      'If a fight starts while you are empty, switch weapons rather than reloading.',
      'Count how often you were caught reloading in the open. Aim for zero.',
    ],
    target: 'Zero fights in a match that you lost while reloading.',
    moveIds: ['mw4-aim-reload', 'mw4-aim-weapon-switch'],
    minutes: 10,
  },
  {
    id: 'mw4-drill-slide',
    game: 'mw4', kind: 'movement', difficulty: 'intermediate', title: 'Slide into cover',
    goal: 'Use sliding to arrive somewhere useful rather than as decoration.',
    where: 'Any mode. A submachine gun helps.',
    steps: [
      'Every slide must finish behind cover or past a doorway.',
      'Come up aiming out of every slide.',
      'If a slide finished in the open, that one did not count.',
    ],
    target: 'Ten slides in a match that each finished behind cover, aiming.',
    moveIds: ['mw4-move-slide'],
    minutes: 12,
  },
  {
    id: 'mw4-drill-map',
    game: 'mw4', kind: 'tactics', difficulty: 'advanced', title: 'Read the map, then act on it',
    goal: 'Turn the minimap from decoration into decisions.',
    where: 'Any objective mode.',
    steps: [
      'Glance at the minimap every time you reload or rotate.',
      'Each time it shows an opponent, change where you are going or where you are aiming.',
      'Do not walk into a lane the map has already told you is held.',
    ],
    target: 'Three rotations in a match that you changed because of the minimap.',
    moveIds: ['mw4-load-map-awareness'],
    minutes: 15,
  },
];

/** Topics where MW4 information is not settled enough to state as fact. */
export const MW4_PENDING = [
  {
    topic: 'Exact default sensitivity values',
    status: 'Partly unverified',
    detail:
      'Reported defaults differ between sources and between updates. The sensitivity tutorial covers method rather than numbers, which is the part that stays true.',
  },
  {
    topic: 'Attachment statistics',
    status: 'Changes with updates',
    detail:
      'Attachment values are balanced through patches. Any specific build goes out of date. The attachment tutorial teaches how to choose instead.',
  },
  {
    topic: 'Killstreak and field upgrade d-pad slots',
    status: 'Partly unverified',
    detail:
      'Which d-pad direction carries which slot is reported inconsistently. The controller settings screen in game shows your actual bindings.',
  },
  {
    topic: 'Tactical sprint limits',
    status: 'Partly unverified',
    detail:
      'Whether tactical sprint is unlimited, timed, or tied to a perk differs across Modern Warfare titles. Treat the technique as correct and the limit as something to check.',
  },
];

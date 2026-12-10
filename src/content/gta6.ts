import type { ButtonRole, Move } from '../types';

/*
  Grand Theft Auto VI, PlayStation 5.

  Rockstar does not publish a controls page of the kind EA publishes, so
  nothing in this file is marked Official. Everything is cross checked across
  specialist references, and the handful of mappings those references disagree
  on are marked Unverified rather than guessed at.

  The game ships several control schemes under Settings, Control Scheme. That
  screen is the final word, and this app says so rather than pretending otherwise.
*/

const SRC = ['gta6-controls-mobalytics', 'gta6-controls-outsider'];

export const GTA6_MOVES: Move[] = [
  /* ------------------------------------------------------------- on foot */
  {
    id: 'gta6-move-basic',
    game: 'gta6', section: 'onfoot', title: 'Moving on foot',
    aka: ['walking', 'running', 'movement'],
    summary: 'Left stick to move, right stick to look. Sprint is a separate input and is worth learning early.',
    context: 'onFoot',
    inputText: 'Left stick to move, right stick for the camera',
    steps: [
      { stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' }, label: 'Move with the left stick', detail: 'How far you push decides walk, jog or run.', holdMs: 1400 },
      { stick: { id: 'rstick', dirs: ['right'], frame: 'absolute' }, label: 'Look with the right stick', detail: 'Keep the camera moving. Most trouble arrives from behind.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Everywhere outside a vehicle.'],
    mistakes: ['Running everywhere in public, which draws attention you do not want.'],
    example: 'Approaching a building you intend to enter quietly: walk, do not sprint.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'movement', 'basics'],
  },
  {
    id: 'gta6-move-sprint',
    game: 'gta6', section: 'onfoot', title: 'Sprinting and climbing',
    aka: ['run', 'sprint', 'jump', 'climb', 'vault'],
    summary: 'Cross handles sprinting, jumping and climbing depending on what is in front of you.',
    context: 'onFoot',
    inputText: 'Cross to sprint, jump and climb',
    steps: [
      { buttons: ['cross'], press: 'hold', label: 'Hold Cross to sprint', detail: 'Some schemes tap rather than hold. Check Settings, Control Scheme.', holdMs: 1500 },
      { buttons: ['cross'], press: 'tap', label: 'Tap at an obstacle to vault', detail: 'The same button climbs fences and walls when you run at them.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Escaping on foot.', 'Crossing ground quickly.', 'Getting over walls during a chase.'],
    mistakes: ['Sprinting into a crowd, which gets you noticed.', 'Trying to climb while already at full sprint into the wall.'],
    example: 'On foot with police behind you, sprint down an alley and vault the fence at the end.',
    verification: 'unverified', sources: SRC,
    note: 'Specialist references disagree on whether sprint is Cross held, L3, or a scheme dependent option. Check Settings, Control Scheme in your own game and treat this entry as a starting point.',
    tags: ['gta6', 'movement'],
  },
  {
    id: 'gta6-move-crouch',
    game: 'gta6', section: 'onfoot', title: 'Crouching and stealth',
    aka: ['sneak', 'stealth', 'crouch'],
    summary: 'Crouching lowers your profile, your noise and your visibility. The foundation of every quiet approach.',
    context: 'stealth',
    inputText: 'Circle to crouch',
    steps: [
      { buttons: ['circle'], press: 'tap', label: 'Press Circle to crouch', detail: 'Movement slows and noise drops.', holdMs: 1400 },
      { stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' }, label: 'Move slowly and use cover', detail: 'Stay behind objects and out of direct lines of sight.', holdMs: 1500 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Approaching a guarded area.', 'Breaking line of sight during a police search.', 'Any mission that rewards going unseen.'],
    mistakes: ['Crouching in the open, which does nothing if you are already visible.', 'Crouch walking everywhere, which is slow with no benefit.'],
    example: 'Approaching a property at night: crouch at the fence line and move along it rather than crossing the lawn.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'stealth'],
  },
  {
    id: 'gta6-move-melee',
    game: 'gta6', section: 'onfoot', title: 'Melee attacks',
    aka: ['punch', 'fight', 'hand to hand'],
    summary: 'Square for unarmed strikes and melee weapons, with L2 to block or brace.',
    context: 'combat',
    inputText: 'Square to strike',
    steps: [
      { buttons: ['square'], press: 'tap', label: 'Press Square to strike', detail: 'Repeated presses chain into a combination.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Hold L2 to block', detail: 'Blocking matters more against armed opponents than you expect.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Fights where drawing a weapon would escalate the situation.', 'Taking somebody down quietly.'],
    mistakes: ['Melee against several armed opponents.', 'Starting a fight in public, which attracts police.'],
    example: 'A street argument that does not need a gun: a short combination ends it without a wanted level.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'combat'],
  },

  /* ------------------------------------------------------------- shooting */
  {
    id: 'gta6-combat-aim',
    game: 'gta6', section: 'combat', title: 'Aiming and shooting',
    aka: ['shoot', 'gunplay', 'aim down sights'],
    summary: 'Hold L2 to aim and press R2 to fire. The most consistently agreed mapping across every source.',
    context: 'combat',
    inputText: 'Hold L2 to aim, R2 to fire',
    steps: [
      { buttons: ['l2'], press: 'hold', label: 'Hold L2 to aim', detail: 'The camera tightens and the reticle appears.', holdMs: 1500 },
      { stick: { id: 'rstick', dirs: ['up-right'], frame: 'absolute' }, label: 'Adjust with the right stick', detail: 'Aim for the upper body rather than the head while learning.', holdMs: 1400 },
      { buttons: ['r2'], press: 'tap', label: 'Fire with R2', detail: 'Short bursts beat holding it down.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'Aim before you break cover, not after.',
    positioning: 'Behind cover with a clear line out. Standing in the open is the main cause of dying here.',
    whenToUse: ['Any firefight.'],
    mistakes: ['Holding R2 continuously, which wastes ammunition and spreads your shots.', 'Standing in the open to shoot.'],
    example: 'Pinned behind a car: aim before you lean out, fire a short burst, and drop back.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'combat', 'shooting'],
  },
  {
    id: 'gta6-combat-cover',
    game: 'gta6', section: 'combat', title: 'Using cover',
    aka: ['take cover', 'cover system'],
    summary: 'Getting behind something solid, which matters more in a firefight than aim does.',
    context: 'combat',
    inputText: 'Circle near cover to attach',
    steps: [
      { stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' }, label: 'Move to solid cover', detail: 'A concrete wall, not a wooden fence.', holdMs: 1400 },
      { buttons: ['circle'], press: 'tap', label: 'Press Circle to take cover', detail: 'The character attaches to the object.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'Aim out from cover', detail: 'Lean out, fire, and return.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    timing: 'Get to cover before the first shot is fired, not after you have been hit.',
    positioning: 'Cover with an exit route. Cover you cannot leave is a trap.',
    whenToUse: ['Every firefight against more than one opponent.'],
    mistakes: ['Using a car as cover, which can catch fire.', 'Staying in one piece of cover while they flank you.'],
    example: 'Outnumbered in a shootout: move between two pieces of cover rather than holding one.',
    verification: 'community', sources: SRC,
    note: 'The cover button is listed as Circle by several references, but some list Circle as crouch in the default scheme. Check Settings, Control Scheme.',
    tags: ['gta6', 'combat', 'cover'],
  },
  {
    id: 'gta6-combat-weapon-switch',
    game: 'gta6', section: 'combat', title: 'Switching weapons',
    aka: ['weapon wheel', 'change gun'],
    summary: 'Holding the weapon wheel button slows time while you choose. Set up your favourites before a mission.',
    context: 'combat',
    inputText: 'Hold L1 for the weapon wheel',
    steps: [
      { buttons: ['l1'], press: 'hold', label: 'Hold L1 for the weapon wheel', detail: 'Time slows while the wheel is open.', holdMs: 1500 },
      { stick: { id: 'rstick', dirs: ['right'], frame: 'absolute' }, label: 'Pick a weapon', detail: 'The right stick selects the category and the weapon.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Before a fight, not during one.', 'Switching to something quiet for a stealth approach.'],
    mistakes: ['Opening the wheel mid firefight while exposed.', 'Carrying the wrong weapon into a close quarters fight.'],
    example: 'Before entering a building, switch to something short ranged rather than a rifle.',
    verification: 'unverified', sources: SRC,
    note: 'Sources disagree on whether the weapon wheel is L1 held or mapped elsewhere, and on what Triangle does in the default scheme. Confirm in Settings, Control Scheme.',
    tags: ['gta6', 'combat', 'weapons'],
  },

  /* -------------------------------------------------------------- driving */
  {
    id: 'gta6-drive-basic',
    game: 'gta6', section: 'driving', title: 'Driving',
    aka: ['drive', 'car controls', 'accelerate', 'brake'],
    summary: 'R2 accelerates, L2 brakes and reverses, the left stick steers. The most consistently agreed mapping in the game.',
    context: 'driving',
    inputText: 'R2 to accelerate, L2 to brake and reverse, left stick to steer',
    steps: [
      { buttons: ['r2'], press: 'hold', label: 'Hold R2 to accelerate', detail: 'The adaptive trigger gives resistance on some vehicles.', holdMs: 1500 },
      { stick: { id: 'lstick', dirs: ['right'], frame: 'absolute' }, label: 'Steer with the left stick', detail: 'Small inputs at speed. Large ones spin the car.', holdMs: 1400 },
      { buttons: ['l2'], press: 'hold', label: 'L2 brakes, then reverses', detail: 'Held from a standstill it puts the car into reverse.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    timing: 'Brake before the corner, accelerate through it. Braking mid corner is what loses control.',
    whenToUse: ['Every vehicle in the game.'],
    mistakes: ['Full throttle into every corner.', 'Steering hard at high speed, which spins most vehicles.'],
    example: 'Approaching a junction at speed: ease off, turn, then accelerate out.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'driving', 'basics'],
  },
  {
    id: 'gta6-drive-handbrake',
    game: 'gta6', section: 'driving', title: 'Handbrake turns',
    aka: ['handbrake', 'drift', 'e-brake', 'sharp turn'],
    summary: 'Cross locks the rear wheels, which swings the back of the car round for a tight turn.',
    context: 'driving',
    inputText: 'Cross for the handbrake',
    steps: [
      { buttons: ['l2'], press: 'tap', label: 'Lose some speed first', detail: 'A handbrake turn at full speed just spins you.', holdMs: 1300 },
      { buttons: ['cross'], press: 'hold', stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' }, label: 'Handbrake and steer', detail: 'Hold Cross and turn into the corner.', holdMs: 1500 },
      { buttons: ['r2'], press: 'hold', label: 'Accelerate out', detail: 'Release the handbrake and power away as the car straightens.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Start the turn slightly before the corner, not at it.',
    whenToUse: ['Tight corners during a chase.', 'Turning around quickly in a narrow street.', 'Escaping police on a junction.'],
    mistakes: ['Handbraking at full speed, which spins the car completely.', 'Holding it too long, so the car stops instead of turning.'],
    example: 'Police behind you and a side street coming up: brake, handbrake into the turn, and accelerate away before they follow.',
    verification: 'community', sources: SRC,
    tags: ['gta6', 'driving', 'escape'],
  },
  {
    id: 'gta6-drive-by',
    game: 'gta6', section: 'driving', title: 'Shooting from a vehicle',
    aka: ['drive-by', 'shoot while driving'],
    summary:
      'Firing from a car while driving. The triggers are already doing the driving, so shooting moves to a shoulder button.',
    context: 'driving',
    inputText: 'R1 to fire from a vehicle',
    steps: [
      { buttons: ['l1'], press: 'hold', label: 'Aim out of the window', detail: 'The camera shifts to the side you are aiming.', holdMs: 1400 },
      { buttons: ['r1'], press: 'tap', label: 'Fire with R1', detail: 'The triggers stay on acceleration and braking.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Fire on a straight. Shooting through a corner means doing neither well.',
    whenToUse: ['A chase where stopping is not an option.', 'Escaping pursuers on a highway.'],
    mistakes: ['Shooting through corners and crashing.', 'Firing in traffic, which raises your wanted level further.'],
    example: 'Pursuit on a straight stretch of road: aim left, short burst at the tyres, then both hands back on the wheel.',
    verification: 'unverified', sources: SRC,
    note:
      'Most specialist references put vehicle shooting on R1, but at least one maps it differently. The game’s Settings, Gameplay screen also has a Combat section with drive-by and shooting assist options. Confirm both before relying on this.',
    tags: ['gta6', 'driving', 'combat'],
  },
  {
    id: 'gta6-drive-exit',
    game: 'gta6', section: 'driving', title: 'Entering and leaving vehicles',
    aka: ['get in car', 'get out', 'steal a car'],
    summary: 'Triangle both enters and leaves a vehicle, and takes one that is already occupied.',
    context: 'driving',
    inputText: 'Triangle to enter or exit',
    steps: [
      { buttons: ['triangle'], press: 'tap', label: 'Press Triangle beside a vehicle', detail: 'Taking an occupied car pulls the driver out and raises your wanted level.', holdMs: 1400 },
      { buttons: ['triangle'], press: 'tap', label: 'Press again to get out', detail: 'Leaving a moving vehicle causes injury.', holdMs: 1400 },
    ],
    difficulty: 'beginner',
    whenToUse: ['Changing vehicle during an escape.', 'Abandoning a car the police have identified.'],
    mistakes: ['Jumping out at speed.', 'Stealing a car in front of police.'],
    example: 'During a chase, turn a corner out of sight, abandon the car, and take another one quietly.',
    verification: 'community', sources: SRC,
    note: 'Sources disagree on whether Triangle is enter and exit or a quick weapon swap in some schemes. Confirm in Settings, Control Scheme.',
    tags: ['gta6', 'driving'],
  },

  /* --------------------------------------------------------------- police */
  {
    id: 'gta6-police-evade',
    game: 'gta6', section: 'police', title: 'Escaping the police',
    aka: ['lose the cops', 'wanted level', 'evade police'],
    summary:
      'Breaking line of sight and staying out of it long enough for the search to end. Outrunning them rarely works on its own.',
    context: 'driving',
    inputText: 'Driving controls, plus getting out of sight',
    steps: [
      { buttons: ['r2'], press: 'hold', label: 'Put distance between you first', detail: 'You need to be out of their view before anything else works.', holdMs: 1500 },
      { stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' }, label: 'Break line of sight', detail: 'Turn off main roads, into alleys, under bridges, into car parks.', holdMs: 1500 },
      { buttons: ['triangle'], press: 'tap', label: 'Change vehicle if they have seen it', detail: 'Out of sight, swap cars, and move away calmly.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'The search only begins counting down once nobody can see you. Staying visible resets your effort.',
    positioning: 'Away from main roads and open ground. Narrow streets and cover are what you want.',
    whenToUse: ['Any wanted level.'],
    mistakes: [
      'Driving in a straight line on a main road, where they simply follow.',
      'Shooting at police, which raises the wanted level rather than lowering it.',
      'Stopping too early, while still in view.',
    ],
    example: 'Two stars and a helicopter above: get under a bridge or into a multi storey car park, wait, then leave quietly in a different car.',
    verification: 'community', sources: SRC,
    note:
      'The exact wanted level mechanics in GTA VI, including how search areas and helicopters behave, are not documented by Rockstar in a controls page. The principles above are cross checked, but the specifics may differ from GTA V. Treat them as a starting point.',
    tags: ['gta6', 'police', 'escape'],
  },
];

/* ---------------------------------------------------------- button roles */

export const GTA6_BUTTONS: ButtonRole[] = [
  {
    button: 'r2', game: 'gta6', context: 'driving', role: 'Accelerate',
    what: 'Drives the vehicle forward. The adaptive trigger adds resistance on some vehicles.',
    how: 'Ease off before corners rather than braking in them.',
    press: ['hold'],
    beginner: 'Short lifts off the throttle keep a car far more stable than hard braking.',
    advanced: 'Trigger resistance can be adjusted in the PlayStation accessibility settings if it interferes.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'l2', game: 'gta6', context: 'driving', role: 'Brake and reverse',
    what: 'Brakes while moving forward, and reverses from a standstill.',
    how: 'Brake before the corner, not during it.',
    press: ['hold'],
    beginner: 'Holding it after stopping puts you in reverse, which surprises people mid chase.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'cross', game: 'gta6', context: 'driving', role: 'Handbrake',
    what: 'Locks the rear wheels for a sharp turn.',
    how: 'Lose some speed first, then handbrake into the corner.',
    press: ['hold'],
    beginner: 'At full speed this spins you rather than turning you.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'triangle', game: 'gta6', context: 'driving', role: 'Enter and exit a vehicle',
    what: 'Gets in or out of a vehicle, and takes an occupied one.',
    how: 'Press beside the vehicle. Do not press it at speed.',
    press: ['tap'],
    beginner: 'Taking an occupied car in view of police raises your wanted level immediately.',
    verification: 'unverified', sources: SRC,
  },
  {
    button: 'l2', game: 'gta6', context: 'combat', role: 'Aim',
    what: 'Raises the weapon and brings up the reticle.',
    how: 'Aim from behind cover before you break it.',
    press: ['hold'],
    beginner: 'Aim at the upper body while you are learning. It is a bigger target than the head.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'r2', game: 'gta6', context: 'combat', role: 'Fire',
    what: 'Fires the equipped weapon.',
    how: 'Short bursts. Holding it down spreads the shots.',
    press: ['tap', 'hold'],
    beginner: 'Two or three rounds at a time is more accurate and uses far less ammunition.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'square', game: 'gta6', context: 'onFoot', role: 'Melee',
    what: 'Unarmed strikes and melee weapon attacks.',
    how: 'Repeated presses chain a combination. L2 blocks.',
    press: ['tap'],
    beginner: 'Avoid melee against anyone armed.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'circle', game: 'gta6', context: 'onFoot', role: 'Crouch and take cover',
    what: 'Lowers your stance, and attaches to cover when you are beside something solid.',
    how: 'Crouch before you are seen, not after.',
    press: ['tap'],
    beginner: 'Crouching in the open does nothing once you have already been spotted.',
    verification: 'unverified', sources: SRC,
  },
  {
    button: 'cross', game: 'gta6', context: 'onFoot', role: 'Sprint, jump and climb',
    what: 'Sprints when held, and jumps or vaults at an obstacle.',
    how: 'Approach walls at a jog rather than a full sprint so the climb triggers.',
    press: ['tap', 'hold'],
    beginner: 'Sources disagree on whether sprint is this button or L3. Check your control scheme.',
    verification: 'unverified', sources: SRC,
  },
  {
    button: 'l1', game: 'gta6', context: 'combat', role: 'Weapon wheel',
    what: 'Opens the weapon wheel and slows time while it is open.',
    how: 'Choose your weapon before a fight rather than during one.',
    press: ['hold'],
    beginner: 'Set up the weapon you expect to need before entering a mission area.',
    verification: 'unverified', sources: SRC,
  },
  {
    button: 'l3', game: 'gta6', context: 'driving', role: 'Horn',
    what: 'Sounds the horn, and on some vehicles engages a boost where one is fitted.',
    how: 'Rarely useful. Avoid using it near police.',
    press: ['tap'],
    beginner: 'Sounding the horn in traffic draws attention.',
    verification: 'unverified', sources: SRC,
  },
  {
    button: 'r3', game: 'gta6', context: 'driving', role: 'Look behind',
    what: 'Swings the camera to look behind the vehicle.',
    how: 'Use it during a chase to see how close pursuers are.',
    press: ['tap', 'hold'],
    beginner: 'Worth a quick glance, not a long look, while driving at speed.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'touchpad', game: 'gta6', context: 'onFoot', role: 'Map',
    what: 'Opens the map and pause menu.',
    how: 'Set a waypoint before you start driving, not while you are moving.',
    press: ['tap'],
    beginner: 'Setting a waypoint gives you directions, which matters in an unfamiliar city.',
    verification: 'community', sources: SRC,
  },
  {
    button: 'options', game: 'gta6', context: 'onFoot', role: 'Pause menu and settings',
    what: 'Opens the pause menu, which includes Settings and the Control Scheme screen.',
    how: 'This is where you confirm every control in this section.',
    press: ['tap'],
    beginner: 'Settings, Control Scheme is the authority. If this app and the game disagree, the game is right.',
    verification: 'community', sources: SRC,
  },
];

/** Topics where GTA VI information is not yet confirmed to this app's standard. */
export const GTA6_PENDING = [
  {
    topic: 'Money making',
    status: 'Not documented here',
    detail:
      'Reliable money making in GTA VI depends on systems and activities that no official Rockstar reference documents, and that differ from GTA V. Rather than present GTA V methods as if they were confirmed for GTA VI, this app leaves the topic out until there is something solid to point at.',
  },
  {
    topic: 'Vehicle recommendations',
    status: 'Not documented here',
    detail:
      'Vehicle handling statistics for GTA VI are not published. Any list of best cars at this point is opinion rather than data. The driving tutorials cover technique, which transfers to any vehicle.',
  },
  {
    topic: 'Wanted level thresholds',
    status: 'Partly unverified',
    detail:
      'How many stars each offence gives, and how the search area behaves at each level, is not documented by Rockstar. The escape tutorial covers principles that are agreed across references rather than exact numbers.',
  },
  {
    topic: 'Default control scheme',
    status: 'Partly unverified',
    detail:
      'Specialist references disagree on several mappings, including the vehicle shooting button, what Triangle does on foot, and whether sprint is Cross or L3. Those entries are marked Unverified. Settings, Control Scheme in the game shows your actual layout.',
  },
];

import type { Move } from '../../types';

/*
  Celebrations.

  EA does not publish a celebration table, so every entry here is cross
  checked across specialist guides. The common ones are agreed everywhere.
  The rarer ones are not: guides contradict each other on Knee Slide, Show
  Respect and Power Slide in particular, so those are marked Unverified.

  The in game celebration menu lists the exact input for your controller,
  and that screen is the final word.
*/

const SRC = ['fc27-celebrations-driffle', 'fc27-celebrations-futfc'];
const BOTH = [...SRC, 'fc27-controls-fifplay'];

export const CELEBRATIONS: Move[] = [
  {
    id: 'fc27-cel-signature',
    game: 'fc27', section: 'celebrations', title: 'Signature celebration',
    aka: ['player celebration', 'own celebration'],
    summary: 'The celebration that belongs to the player who scored. One button, and it always fits.',
    context: 'attacking',
    inputText: 'Cross',
    steps: [{ buttons: ['cross'], press: 'tap', label: 'Press Cross after scoring', detail: 'The scorer plays their own signature celebration.', holdMs: 1400 }],
    difficulty: 'beginner',
    timing: 'Any time in the window after the ball goes in.',
    whenToUse: ['When you want the celebration to look right rather than be clever.'],
    example: 'A big goal with a player who has a famous celebration. Press Cross and let the game do it.',
    verification: 'community', sources: BOTH,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-random',
    game: 'fc27', section: 'celebrations', title: 'Random celebration',
    aka: ['surprise celebration'],
    summary: 'The game picks one of your unlocked celebrations. Good when you cannot remember any inputs.',
    context: 'attacking',
    inputText: 'Circle',
    steps: [{ buttons: ['circle'], press: 'tap', label: 'Press Circle after scoring', detail: 'Picks at random from what you have unlocked.', holdMs: 1400 }],
    difficulty: 'beginner',
    whenToUse: ['When you have not learned the inputs yet.'],
    verification: 'community', sources: BOTH,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-skip',
    game: 'fc27', section: 'celebrations', title: 'Skip the celebration',
    aka: ['no celebration', 'skip', 'get on with it'],
    summary:
      'Cuts straight back to kick off. The most useful one on this page when you are two down with five minutes left.',
    context: 'attacking',
    inputText: 'L1 + R1',
    steps: [{ buttons: ['l1', 'r1'], press: 'tap', label: 'Press L1 and R1 together', detail: 'Press it the moment the ball crosses the line.', holdMs: 1400 }],
    difficulty: 'beginner',
    timing: 'Immediately. Leave it and the celebration plays out.',
    whenToUse: ['Chasing a game.', 'Against somebody who celebrates every goal at full length.'],
    example: 'Eighty fifth minute, you pull one back and need two more. Skip it and restart.',
    verification: 'community', sources: BOTH,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-thumb-suck',
    game: 'fc27', section: 'celebrations', title: 'Thumb suck',
    summary: 'A running celebration. Hold the button and the player keeps going.',
    context: 'attacking',
    inputText: 'Hold Square',
    steps: [{ buttons: ['square'], press: 'hold', label: 'Hold Square after scoring', detail: 'Keep holding while the player runs.', holdMs: 1600 }],
    difficulty: 'beginner',
    verification: 'community', sources: SRC,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-aeroplane',
    game: 'fc27', section: 'celebrations', title: 'Aeroplane',
    aka: ['airplane', 'arms out'],
    summary: 'Arms out, running wide. One of the few on the stick click.',
    context: 'attacking',
    inputText: 'Hold R3',
    steps: [{ buttons: ['r3'], press: 'hold', label: 'Hold R3 after scoring', detail: 'Press the right stick in and hold it.', holdMs: 1600 }],
    difficulty: 'beginner',
    verification: 'community', sources: SRC,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-point-sky',
    game: 'fc27', section: 'celebrations', title: 'Point to the sky',
    summary: 'A right stick gesture rather than a button. Most of the quieter celebrations work this way.',
    context: 'attacking',
    inputText: 'Hold right stick up',
    steps: [{ stick: { id: 'rstick', dirs: ['up'], press: 'hold', frame: 'absolute' }, label: 'Hold the right stick up', detail: 'Hold it rather than flicking.', holdMs: 1600 }],
    difficulty: 'beginner',
    verification: 'community', sources: SRC,
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-calm-down',
    game: 'fc27', section: 'celebrations', title: 'Calm down',
    aka: ['shush', 'settle down'],
    summary: 'An unlockable celebration, and reported as offline only.',
    context: 'attacking',
    inputText: 'Hold L1, double tap Triangle',
    steps: [
      { buttons: ['l1'], press: 'hold', label: 'Hold L1', holdMs: 1200 },
      { buttons: ['l1', 'triangle'], press: 'double-tap', label: 'Double tap Triangle', detail: 'Keep L1 held through both taps.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    verification: 'community', sources: SRC,
    note: 'Reported as an unlockable and as offline only. If it does nothing in an online match, that is why.',
    tags: ['fc27', 'celebrations'],
  },
  {
    id: 'fc27-cel-nap',
    game: 'fc27', section: 'celebrations', title: 'Nap',
    aka: ['sleep', 'sleeping'],
    summary: 'One of the celebrations added in FC 27. A trigger plus a double flick.',
    context: 'attacking',
    inputText: 'R2 + flick right stick up twice',
    steps: [
      { buttons: ['r2'], press: 'hold', label: 'Hold R2', holdMs: 1200 },
      { buttons: ['r2'], stick: { id: 'rstick', dirs: ['up', 'up'], press: 'flick', frame: 'absolute' }, label: 'Flick the right stick up twice', holdMs: 1600 },
    ],
    difficulty: 'intermediate',
    verification: 'community', sources: SRC,
    note: 'New in FC 27, so it appears in fewer guides than the older celebrations. Check the celebration menu if it does not work.',
    tags: ['fc27', 'celebrations', 'new'],
  },
  {
    id: 'fc27-cel-motorbike',
    game: 'fc27', section: 'celebrations', title: 'Motorbike',
    summary: 'Another FC 27 addition. A trigger and a flick in two directions.',
    context: 'attacking',
    inputText: 'L2 + flick right stick up then down',
    steps: [
      { buttons: ['l2'], press: 'hold', label: 'Hold L2', holdMs: 1200 },
      { buttons: ['l2'], stick: { id: 'rstick', dirs: ['up', 'down'], press: 'flick', frame: 'absolute' }, label: 'Flick up, then down', holdMs: 1700 },
    ],
    difficulty: 'intermediate',
    verification: 'community', sources: SRC,
    note: 'New in FC 27.',
    tags: ['fc27', 'celebrations', 'new'],
  },
  {
    id: 'fc27-cel-knee-slide',
    game: 'fc27', section: 'celebrations', title: 'Knee slide',
    aka: ['slide', 'knee skid'],
    summary: 'The classic slide across the grass. Guides do not agree on the input.',
    context: 'attacking',
    inputText: 'Guides disagree. Check the celebration menu',
    steps: [
      { buttons: ['r1'], press: 'hold', label: 'Hold a shoulder button', detail: 'One guide says R1, another says L1.', holdMs: 1300 },
      { stick: { id: 'rstick', dirs: ['left', 'left'], press: 'flick', frame: 'absolute' }, label: 'Flick the right stick twice', detail: 'The direction also differs between guides.', holdMs: 1500 },
    ],
    difficulty: 'intermediate',
    verification: 'unverified', sources: SRC,
    note:
      'Deliberately not stated as fact. One reference gives hold R1 with two left flicks, another gives a different shoulder button and direction. Rather than pick one, look it up in the game: Customise, Celebrations shows the input for your controller.',
    tags: ['fc27', 'celebrations'],
  },
];

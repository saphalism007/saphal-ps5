import type { Move } from '../../types';

/*
  Goalkeeping.

  Two different jobs live here. Most of the time the keeper plays himself and
  your only decision is whether to send him out. The rest of the time, at a
  penalty or in Clubs, you are the keeper.

  References agree on rushing out and disagree on which stick moves the keeper
  manually, so that entry is marked Unverified.
*/

const SRC = ['fc27-controls-fifplay', 'fc27-controls-fifauteam', 'fc27-keeper-futshop'];

export const GOALKEEPING: Move[] = [
  {
    id: 'fc27-gk-rush-out',
    game: 'fc27', section: 'goalkeeping', title: 'Rushing the keeper out',
    aka: ['keeper out', 'come out', 'close the angle'],
    summary:
      'Sends the keeper off his line to close the angle. The most powerful and most misused button in defending.',
    context: 'defending',
    inputText: 'Hold Triangle',
    steps: [
      { buttons: ['triangle'], press: 'hold', label: 'Hold Triangle', detail: 'The keeper advances while you hold it.', holdMs: 1600 },
      { buttons: ['triangle'], press: 'release', label: 'Release to stop him', detail: 'Let go early. Holding it all the way takes him out of the goal.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing:
      'Release before he reaches the attacker. A keeper still moving forward when the shot comes is a keeper who is beaten.',
    positioning: 'Only when the attacker is through and there is nobody covering. Not as a reflex.',
    whenToUse: ['A striker clean through with no defender near.', 'A loose ball in the box you can reach first.'],
    mistakes: [
      'Holding it down. The keeper runs past the ball and the goal is empty.',
      'Rushing out when a defender is already covering, which leaves the net open for the cutback.',
      'Rushing at somebody who still has the ball under control and is waiting for exactly that.',
    ],
    example: 'A through ball splits your centre backs and the striker is clear. Tap it, let the keeper take two steps, release.',
    verification: 'community', sources: SRC,
    tags: ['fc27', 'goalkeeper', 'defending'],
  },
  {
    id: 'fc27-gk-rush-centre',
    game: 'fc27', section: 'goalkeeping', title: 'Rush out and contain',
    summary: 'A variation that brings the keeper out while keeping him facing the ball rather than diving in.',
    context: 'defending',
    inputText: 'Triangle, then Triangle again',
    steps: [
      { buttons: ['triangle'], press: 'tap', label: 'Tap Triangle to start him out', holdMs: 1300 },
      { buttons: ['triangle'], press: 'tap', label: 'Tap again to contain', detail: 'He stays upright and closes the angle rather than committing.', holdMs: 1500 },
    ],
    difficulty: 'advanced',
    timing: 'As the attacker takes his touch, not after he has set himself.',
    whenToUse: ['A one on one where you want the angle closed without committing to a dive.'],
    mistakes: ['Using it from distance, where it achieves nothing.'],
    verification: 'community', sources: SRC,
    note: 'Described consistently across references but never documented by EA. Treat the principle as right and the exact behaviour as something to feel out in the Practice Arena.',
    tags: ['fc27', 'goalkeeper'],
  },
  {
    id: 'fc27-gk-manual',
    game: 'fc27', section: 'goalkeeping', title: 'Moving the keeper yourself',
    aka: ['manual keeper', 'control the goalkeeper'],
    summary: 'Takes direct control of the keeper while you still control an outfield player.',
    context: 'defending',
    inputText: 'Hold R3 and move a stick. Check which stick in your controls screen',
    steps: [
      { buttons: ['r3'], press: 'hold', label: 'Hold R3', detail: 'This hands you the keeper.', holdMs: 1400 },
      { buttons: ['r3'], stick: { id: 'rstick', dirs: ['left'], press: 'hold', frame: 'absolute' }, label: 'Steer him across the goal', detail: 'Small movements. He is slow to recover.', holdMs: 1600 },
    ],
    difficulty: 'advanced',
    timing: 'Before the shot, never during it.',
    positioning: 'A step off the line towards the near post covers most shots. Further out covers nothing.',
    whenToUse: ['A long shot you can see coming.', 'Narrowing the angle on a wide chance.'],
    mistakes: [
      'Grabbing the keeper mid shot and dragging him the wrong way.',
      'Wandering too far and leaving the goal open.',
      'Using it at all before you can defend well without it.',
    ],
    example: 'The opponent is lining up from distance. Nudge the keeper a step towards the side he favours, then let go.',
    verification: 'unverified', sources: SRC,
    note:
      'References disagree on the stick. Most say R3 held with the right stick, one says the left stick moves him along his line. Settings, Controller Settings in game shows your actual mapping, and that is the one to trust.',
    tags: ['fc27', 'goalkeeper', 'advanced'],
  },
  {
    id: 'fc27-gk-save-penalty',
    game: 'fc27', section: 'goalkeeping', title: 'Saving a penalty',
    aka: ['penalty save', 'dive'],
    summary: 'Move along the line first, then dive. Most saved penalties are guessed early and committed late.',
    context: 'setPiece',
    inputText: 'Left stick to move, right stick to dive',
    steps: [
      { stick: { id: 'lstick', dirs: ['left'], press: 'hold', frame: 'absolute' }, label: 'Shift along the line', detail: 'Small movement before the run up finishes.', holdMs: 1500 },
      { stick: { id: 'rstick', dirs: ['down-right'], press: 'flick', frame: 'absolute' }, label: 'Dive with the right stick', detail: 'Down and to a side for a low ball, straight to a side for higher.', holdMs: 1600 },
    ],
    difficulty: 'advanced',
    timing: 'Dive as the striker plants his standing foot, not when he starts running.',
    whenToUse: ['Every penalty you face.'],
    mistakes: [
      'Diving as soon as the run up starts, which is a guess with no information.',
      'Moving so far along the line that the middle is open.',
      'Always diving the same way, which a human opponent reads within two penalties.',
    ],
    example: 'In a shootout, stay central and still, then dive late. Low corners are the hardest to reach, so favour down.',
    verification: 'community', sources: SRC,
    note: 'Lists agree that diving uses the right stick with a direction and moving uses the left, but not on the finer inputs.',
    tags: ['fc27', 'goalkeeper', 'penalties'],
  },
  {
    id: 'fc27-gk-catch-punch',
    game: 'fc27', section: 'goalkeeping', title: 'Catch or punch a cross',
    summary: 'When you have the keeper, deciding whether to claim the ball or clear it.',
    context: 'defending',
    inputText: 'Square to gather, Circle to punch. Confirm in your controls screen',
    steps: [
      { buttons: ['square'], press: 'tap', label: 'Square to gather the ball', detail: 'For a cross you can reach cleanly.', holdMs: 1400 },
      { buttons: ['circle'], press: 'tap', label: 'Circle to punch clear', detail: 'For a crowded box where catching is a risk.', holdMs: 1400 },
    ],
    difficulty: 'advanced',
    timing: 'Commit as the cross leaves the boot, not when it arrives.',
    whenToUse: ['Crosses into a busy box.', 'Corners where the ball is in range.'],
    mistakes: ['Trying to catch in a crowd and spilling it.', 'Punching a ball you could have held, which gives possession straight back.'],
    verification: 'unverified', sources: SRC,
    note:
      'Guides conflict here. Some give Square to gather and Circle to punch, others swap them, and at least one lists both as drop kicks. Look at Button Help in game before trusting this one.',
    tags: ['fc27', 'goalkeeper'],
  },
  {
    id: 'fc27-gk-distribution',
    game: 'fc27', section: 'goalkeeping', title: 'Starting the attack from the keeper',
    aka: ['distribution', 'throw', 'goal kick'],
    summary: 'What the keeper does with the ball decides whether you start an attack or give possession away.',
    context: 'attacking',
    inputText: 'Cross to throw or roll, Triangle to kick long',
    steps: [
      { buttons: ['cross'], press: 'tap', label: 'Short throw to a full back', detail: 'Aim away from pressure, not towards your centre backs.', holdMs: 1500 },
      { buttons: ['triangle'], press: 'hold', label: 'Or kick long', detail: 'Only with a target worth aiming at.', holdMs: 1400 },
    ],
    difficulty: 'intermediate',
    timing: 'Release quickly against a team that presses the goal kick.',
    positioning: 'Throw to the side the opponent is not pressing.',
    whenToUse: ['Every goal kick and every save you hold.'],
    mistakes: [
      'Rolling it to a centre back with a striker already closing him down.',
      'Kicking long every time, which hands the ball back half the time.',
    ],
    example: 'They press high after a save. Throw it flat and early to the free full back rather than playing through the middle.',
    verification: 'community', sources: SRC,
    tags: ['fc27', 'goalkeeper', 'passing'],
  },
];

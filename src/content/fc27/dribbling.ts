import type { Move } from '../../types';

/*
  Dribbling: keeping the ball when somebody is trying to take it off you.

  Separate from the skill moves academy on purpose. Skill moves beat a
  defender with a trick. These beat him with control, and they work far more
  often.
*/

const WIKI = ['fc27-controls-wiki', 'fc27-controls-fifplay'];

export const DRIBBLING: Move[] = [
  {
    id: 'fc27-drib-close',
    game: 'fc27', section: 'dribbling', title: 'Close control dribbling',
    aka: ['normal dribbling', 'close control'],
    summary: 'Moving with the ball at walking pace, touches short, body between the ball and the defender.',
    context: 'attacking',
    inputText: 'Left stick, no sprint',
    steps: [
      { stick: { id: 'lstick', dirs: ['up-right'], press: 'hold', frame: 'facing' }, label: 'Move with the left stick only', detail: 'Thumb off the sprint trigger entirely.', holdMs: 1600 },
    ],
    difficulty: 'beginner',
    timing: 'The moment a defender comes within a couple of yards.',
    positioning: 'Face where you want to go, not where the defender is.',
    whenToUse: ['Anywhere near an opponent.', 'In a crowded midfield.', 'Receiving with your back to goal.'],
    mistakes: ['Holding sprint near defenders, which makes every touch long and every turn slow.'],
    example: 'Picking the ball up in midfield with a defender closing. Let go of sprint and the touches tighten immediately.',
    verification: 'carried-over', sources: WIKI,
    tags: ['fc27', 'dribbling', 'basics'],
  },
  {
    id: 'fc27-drib-agile',
    game: 'fc27', section: 'dribbling', title: 'Agile dribbling',
    aka: ['quick dribbling', 'r1 dribbling'],
    summary: 'Fast, sharp touches that let you change direction without the long touch a sprint gives you.',
    context: 'attacking',
    inputText: 'Hold R1 and move the left stick',
    steps: [
      { buttons: ['r1'], press: 'hold', label: 'Hold R1', detail: 'The player drops into quick, sharp touches.', holdMs: 1400 },
      { buttons: ['r1'], stick: { id: 'lstick', dirs: ['right', 'up'], press: 'hold', frame: 'facing' }, label: 'Change direction while holding', detail: 'Short movements. This is for shifting a defender, not covering ground.', holdMs: 1700 },
    ],
    difficulty: 'intermediate',
    timing: 'In the final third, with a defender square on to you.',
    positioning: 'Facing the defender, with space on at least one side.',
    whenToUse: ['One on one at the edge of the box.', 'Making a yard for a shot or a cutback.'],
    mistakes: [
      'Using it to carry the ball upfield. It is slow by design.',
      'Agile dribbling into two defenders, where there is nowhere to shift to.',
    ],
    example: 'Just outside the box with a full back in front of you. Two sharp touches across him opens the shooting angle.',
    verification: 'carried-over', sources: WIKI,
    note: 'Carried over from the previous edition. EA did not document agile dribbling in the FC 27 notes, so the button is reported rather than confirmed for this edition.',
    tags: ['fc27', 'dribbling'],
  },
  {
    id: 'fc27-drib-shield',
    game: 'fc27', section: 'dribbling', title: 'Shielding the ball',
    aka: ['protect the ball', 'hold it up', 'back to goal'],
    summary: 'Putting your body between the defender and the ball, and waiting for support.',
    context: 'attacking',
    inputText: 'Hold L2 with no direction, or L2 and away from the defender',
    steps: [
      { buttons: ['l2'], press: 'hold', label: 'Hold L2', detail: 'The player turns side on and shields.', holdMs: 1500 },
      { buttons: ['l2'], stick: { id: 'lstick', dirs: ['left'], press: 'hold', frame: 'facing' }, label: 'Lean away from the defender', detail: 'Hold the stick away from him, not towards goal.', holdMs: 1600 },
    ],
    difficulty: 'intermediate',
    timing: 'As the defender arrives, not after he has got a foot in.',
    positioning: 'Side on, with your body between him and the ball.',
    whenToUse: ['A long ball to a striker with his back to goal.', 'Killing time in the corner with a lead.', 'Waiting for a midfielder to arrive.'],
    mistakes: [
      'Shielding with a small, weak player against a big defender.',
      'Shielding in your own penalty area, where losing it is a goal.',
      'Holding it so long that the support run has gone past you.',
    ],
    example: 'One up with two minutes left. Take it to the corner flag, shield, and make them foul you.',
    verification: 'carried-over', sources: WIKI,
    tags: ['fc27', 'dribbling', 'game management'],
  },
  {
    id: 'fc27-drib-first-touch',
    game: 'fc27', section: 'dribbling', title: 'Directing your first touch',
    aka: ['first touch', 'touch into space'],
    summary:
      'Where the ball goes when it arrives is decided by where you are pointing the stick before it gets there.',
    context: 'attacking',
    inputText: 'Left stick, before the ball arrives',
    steps: [
      { stick: { id: 'lstick', dirs: ['up-left'], press: 'hold', frame: 'facing' }, label: 'Point into space as the pass travels', detail: 'Hold the direction before the ball reaches you.', holdMs: 1700 },
    ],
    difficulty: 'intermediate',
    timing: 'While the ball is still moving towards you. After it arrives is too late.',
    positioning: 'Point away from the nearest defender, into the space you want next.',
    whenToUse: ['Every pass you receive under pressure.'],
    mistakes: ['Standing still and letting the ball come to your feet with a defender behind you.'],
    example: 'Receiving on the half turn in midfield. Point forward as it travels and you are facing the right way as it lands.',
    verification: 'carried-over', sources: WIKI,
    tags: ['fc27', 'dribbling', 'basics'],
  },
  {
    id: 'fc27-drib-knock-on',
    game: 'fc27', section: 'dribbling', title: 'Knock the ball past and run',
    aka: ['knock on', 'push and run', 'pace abuse'],
    summary: 'Using pace properly: a long touch into space, then sprint. Only works with the space to use.',
    context: 'attacking',
    inputText: 'Hold R2 and push the left stick into space',
    steps: [
      { buttons: ['r2'], press: 'hold', stick: { id: 'lstick', dirs: ['up'], press: 'hold', frame: 'facing' }, label: 'Hold sprint into the space', detail: 'The touch goes long, which is what you want here.', holdMs: 1700 },
    ],
    difficulty: 'beginner',
    timing: 'Once you are already past the defender, or level with him.',
    positioning: 'Down a channel with grass in front. Never into a crowd.',
    whenToUse: ['A fast winger against a slow full back.', 'Breaking into open space on the counter.'],
    mistakes: [
      'Doing it with a defender in front of you rather than beside you.',
      'Running into the corner where the chance dies.',
    ],
    example: 'Your winger is level with their full back and the touchline is clear. Push it past him and go.',
    verification: 'carried-over', sources: WIKI,
    tags: ['fc27', 'dribbling', 'attacking'],
  },
];

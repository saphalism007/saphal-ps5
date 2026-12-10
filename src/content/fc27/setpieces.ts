import type { Move } from '../../types';

/*
  Set pieces.

  FC 27 reworked corners: after you pick the delivery area the camera moves
  towards the box and you control an attacker for a short window, where you can
  move, switch, run, shield or use Avoidance. Players no longer drift into the
  best position on their own, so first contact is now something you have to win.

  Penalties and free kicks are not restated in EA's FC 27 notes. Those entries
  describe the carried over approach and say so.
*/

export const SET_PIECES: Move[] = [
  {
    id: 'fc27-set-freekick-shot',
    game: 'fc27',
    section: 'setpieces',
    title: 'Direct free kick',
    aka: ['free kick', 'shooting free kick', 'set piece shot'],
    summary:
      'Aim with the left stick, set power with Circle, and apply curl with the right stick as the ball is struck.',
    context: 'setPiece',
    inputText: 'Left stick to aim, Circle for power, right stick for curl',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim over or around the wall',
        detail: 'The aim marker moves with the left stick. Pick a corner, not the middle.',
        holdMs: 1400,
      },
      {
        buttons: ['circle'],
        press: 'hold',
        label: 'Set the power',
        detail: 'Around a third from twenty yards. More distance needs more power.',
        holdMs: 1500,
      },
      {
        stick: { id: 'rstick', dirs: ['left'], frame: 'absolute' },
        label: 'Apply curl as it is struck',
        detail: 'The right stick bends the ball. Left curls it one way, right the other.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'The curl input goes in as the ball is struck, not before the run-up.',
    positioning:
      'Pick a taker with good free kick attributes and the right foot for the side you are on.',
    whenToUse: ['Direct free kicks within range of goal, roughly eighteen to twenty five yards.'],
    mistakes: [
      'Too much power, which sails it over.',
      'Aiming at the middle of the goal, where the keeper is standing.',
      'Taking it with whoever happens to be nearest rather than your best taker.',
    ],
    example:
      'Free kick twenty yards out, slightly left. Aim just inside the far post, a third of the power bar, and curl it right as it is struck.',
    beginner: 'Spend time in the practice arena. Free kicks are pure repetition and improve quickly.',
    advanced:
      'Vary it. If you always go over the wall to the same corner, the keeper position will start to beat you.',
    verification: 'community',
    sources: ['fc27-controls-wiki'],
    note:
      'EA’s FC 27 notes do not restate free kick controls. The aim, power and curl approach above is cross checked across specialist references. Confirm the exact inputs in the practice arena.',
    tags: ['set pieces', 'free kick', 'shooting'],
  },
  {
    id: 'fc27-set-freekick-pass',
    game: 'fc27',
    section: 'setpieces',
    title: 'Free kick routines',
    aka: ['short free kick', 'free kick pass', 'free kick cross'],
    summary:
      'Not every free kick is a shot. Passing short or crossing in is often the higher percentage choice.',
    context: 'setPiece',
    inputText: 'Cross to pass short, Square to cross into the box',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Aim the delivery',
        detail: 'Near post, penalty spot or far post.',
        holdMs: 1300,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Cross it in with Square',
        detail: 'Power sets how far it travels, exactly like an open play cross.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Deliver as your runners start moving, not while they are standing still.',
    positioning: 'Get your tall players forward first, and keep at least two back for the counter.',
    whenToUse: [
      'Free kicks too far out to shoot.',
      'Wide free kicks where a cross is more dangerous than a shot.',
      'When you have a strong aerial team.',
    ],
    mistakes: [
      'Shooting from every free kick regardless of distance and angle.',
      'Crossing with nobody attacking the ball.',
      'Leaving nobody back, so a cleared free kick becomes a counterattack.',
    ],
    example:
      'Free kick thirty five yards out on the right. Too far to shoot, so you aim at the penalty spot and cross it in.',
    beginner: 'Distance is the test. Outside twenty five yards, cross it.',
    advanced:
      'With FC 27 crossing reworked so delivery lands in space rather than on a player, aim and power on a free kick cross matter as much as they do in open play.',
    verification: 'community',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['set pieces', 'free kick', 'crossing'],
  },
  {
    id: 'fc27-set-penalty',
    game: 'fc27',
    section: 'setpieces',
    title: 'Penalties',
    aka: ['penalty kick', 'spot kick', 'pen'],
    summary:
      'Aim with the left stick, set power with Circle, and keep the power low. Most missed penalties are hit too hard.',
    context: 'setPiece',
    inputText: 'Left stick to aim, Circle for power',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Aim with the left stick',
        detail: 'Pick a side and commit. Aim low and wide rather than high.',
        holdMs: 1500,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Low power',
        detail: 'Around a quarter to a third. Power is what sends penalties over the bar.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Set the aim during the run-up, and keep holding it as the ball is struck.',
    positioning: 'Choose a taker with good composure and penalty attributes.',
    whenToUse: ['Penalties in a match, and shootouts.'],
    mistakes: [
      'Full power, which is the most common miss.',
      'Aiming high, where the margin for error is smallest.',
      'Going the same side every time in a shootout.',
    ],
    example: 'Aim low to the keeper’s right, a quarter of the power bar, and hold the aim through the strike.',
    beginner: 'Low and to a corner. Nothing else is needed.',
    advanced: 'In a shootout, vary the side and the height. A pattern will be read.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    note:
      'EA’s FC 27 notes do not cover penalties, and the specialist controls listing used here does not either. The approach above is the carried over method. Confirm the exact inputs and any composure mechanic in the practice arena before a match matters.',
    tags: ['set pieces', 'penalty'],
  },
  {
    id: 'fc27-set-corner',
    game: 'fc27',
    section: 'setpieces',
    title: 'Corners',
    aka: ['corner kick', 'corners'],
    summary:
      'Reworked for FC 27. You pick the delivery area, then get a window of control inside the box before the ball comes in.',
    context: 'setPiece',
    inputText: 'Left stick to aim, Square to deliver, then Hold R1 for Avoidance in the box',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Target the delivery area',
        detail: 'Near post, penalty spot or far post.',
        holdMs: 1400,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Set the delivery',
        detail: 'The camera then moves towards the box for the second phase.',
        holdMs: 1400,
      },
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Hold R1 to move through the crowd',
        detail: 'Avoidance. Your player moves through a packed box without being blocked.',
        holdMs: 1600,
      },
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Time the run yourself',
        detail: 'Players no longer move automatically into the best position. First contact is on you.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'The window to move in the box is short, and closes once the delivery comes in. Use all of it.',
    positioning:
      'Find space away from your marker before the ball is struck, rather than standing where the game put you.',
    whenToUse: ['Every attacking corner.'],
    mistakes: [
      'Waiting passively for the ball, as in earlier editions. Free movement is the default now.',
      'Crowding one area, so one defender covers two attackers.',
      'Forgetting that a short corner skips the second phase entirely.',
    ],
    example:
      'Corner from the right. Target the penalty spot, then in the second phase hold R1 and slip your striker away from his marker into that space.',
    beginner: 'The second phase is the point. Move somebody, do not just watch.',
    advanced:
      'EA stated that clean headers from corners need more precision and happen less often in FC 27, but are more accurate when contact is clean. Winning the position matters more than the delivery.',
    combinesWith: ['fc27-attack-avoidance', 'fc27-shot-header'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    note:
      'EA documented the corner rework, the second phase of control and Avoidance as Hold R1. Short corners return you to your normal camera and skip the second phase.',
    tags: ['set pieces', 'corner', 'new in fc27'],
  },
  {
    id: 'fc27-set-short-corner',
    game: 'fc27',
    section: 'setpieces',
    title: 'Short corners',
    aka: ['short corner', 'corner routine'],
    summary:
      'Playing the corner short instead of into the box. Skips the second phase and creates a crossing angle from open play.',
    context: 'setPiece',
    inputText: 'Cross to play it short',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Call a player short',
        detail: 'A teammate comes towards the corner flag.',
        holdMs: 1300,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Pass short',
        detail: 'You are now in open play, with the camera back to normal.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Useful when the box is packed and a direct delivery has no chance.',
    positioning: 'Two players near the corner, with the rest holding their positions in the box.',
    whenToUse: [
      'Against a team that defends the box well in the air.',
      'When you want to pull defenders out of the box.',
      'To create a better crossing angle from the edge of the area.',
    ],
    mistakes: [
      'Playing short with nobody supporting, which just concedes possession.',
      'Taking too long, which lets the whole defence set.',
    ],
    example:
      'Their box is crowded and you keep losing the headers. Play it short, draw two defenders out, and cross from a better angle with more space inside.',
    beginner: 'Worth having as an alternative so your corners are not entirely predictable.',
    advanced:
      'A short corner returns you to your chosen gameplay camera and skips the second phase, so it is a different kind of chance entirely, not a variation on the same one.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['set pieces', 'corner'],
  },
  {
    id: 'fc27-set-throw-in',
    game: 'fc27',
    section: 'setpieces',
    title: 'Throw-ins',
    aka: ['throw in', 'throw'],
    summary:
      'Aim with the left stick and pick the length. FC 27 adds shielding and avoidance to throw-in situations.',
    context: 'setPiece',
    inputText: 'Cross for a short throw, Square for a longer one, L2 to shield',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Pick the receiver',
        detail: 'Aim at a player with space, not the nearest one.',
        holdMs: 1300,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Throw it short',
        detail: 'Short and simple keeps possession.',
        holdMs: 1400,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Shield on receiving',
        detail: 'The receiver can shield the ball while support arrives.',
        holdMs: 1500,
      },
    ],
    difficulty: 'beginner',
    timing: 'Take it quickly while the opponent is still getting back into shape.',
    positioning: 'Give the thrower two angles, one forward and one back.',
    whenToUse: ['Every throw-in.'],
    mistakes: [
      'Throwing into a marked player with his back to the touchline.',
      'Taking too long, which lets them organise.',
      'Throwing long into a crowd for no reason.',
    ],
    example:
      'Throw-in in your own half. Short to the full back, who shields while the midfielder comes to support, and the ball is safely out.',
    beginner: 'Short and backwards is nearly always safe. Take it fast.',
    advanced:
      'A quick throw against a team still recovering is one of the easiest ways to create an overload in the final third.',
    verification: 'community',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    note:
      'Specialist references note that throw-ins gained shielding and avoidance in FC 27. The exact button for each throw length is carried over, so confirm it in the game.',
    tags: ['set pieces', 'throw in'],
  },
  {
    id: 'fc27-set-goal-kick',
    game: 'fc27',
    section: 'setpieces',
    title: 'Goal kicks',
    aka: ['goal kick', 'kick from the keeper'],
    summary:
      'Short to a centre back to build, or long to a target man. The choice should depend on where their players are, not habit.',
    context: 'setPiece',
    inputText: 'Cross for a short goal kick, Square for a long one',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Pick a side',
        detail: 'Short to whichever centre back has more space.',
        holdMs: 1300,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Short to build out',
        detail: 'Or Square with high power to go long.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Take it quickly when they are not set. Wait when you want to draw them forward.',
    positioning: 'Spread the centre backs wide and drop a midfielder in to make a third option.',
    whenToUse: [
      'Short when they are not pressing, to build an attack.',
      'Long when they press heavily, to go over the top of it.',
    ],
    mistakes: [
      'Playing short into a press with no third option.',
      'Going long every time with a small striker who never wins it.',
    ],
    example:
      'They push two players onto your centre backs. Go long to the target man instead, and win the second ball in midfield.',
    beginner: 'Look at where their players are standing before you choose. That is the whole decision.',
    advanced:
      'Mixing short and long makes their press a guess. Doing the same thing every goal kick makes it a plan.',
    combinesWith: ['fc27-pass-build-from-keeper'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['set pieces', 'goal kick', 'build-up'],
  },
  {
    id: 'fc27-set-defending-free-kicks',
    game: 'fc27',
    section: 'setpieces',
    title: 'Defending free kicks and corners',
    aka: ['defending set pieces', 'wall', 'defending corners'],
    summary:
      'Set the wall, pick the right defender early, and mark the space rather than ball watching.',
    context: 'setPiece',
    inputText: 'D-pad to adjust the wall, right stick to pick your defender',
    steps: [
      {
        buttons: ['dpad-up'],
        press: 'tap',
        label: 'Set the wall',
        detail: 'Add or remove players, and choose whether to charge it.',
        holdMs: 1400,
      },
      {
        stick: { id: 'rstick', dirs: ['up-right'], frame: 'absolute' },
        press: 'flick',
        label: 'Pick your defender early',
        detail: 'Choose the man who can reach the dangerous area, before the ball is struck.',
        holdMs: 1500,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Hold position and attack the ball',
        detail: 'Do not reach. Win the position and the header follows.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Everything is decided before the ball is struck. Once it is in the air it is too late.',
    positioning:
      'Cover the penalty spot and the far post. Those are where set piece goals actually come from.',
    whenToUse: ['Every free kick and corner against you.'],
    mistakes: [
      'Ball watching while an attacker moves behind you.',
      'Leaving the far post unmarked.',
      'Charging the wall out of habit, which opens a gap under it.',
    ],
    example:
      'Corner against you. Flick to the centre back covering the penalty spot before the ball is struck, hold position, and head it clear.',
    beginner: 'Pick your defender before the kick. That one habit prevents most set piece goals.',
    advanced:
      'FC 27 removed automatic positioning in the box at corners and made free movement the default, which applies to defenders too. You have to move them yourself.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['set pieces', 'defending'],
  },
  {
    id: 'fc27-set-knuckleball',
    game: 'fc27', section: 'setpieces', title: 'Knuckleball free kick',
    aka: ['knuckle ball', 'dipping free kick'],
    summary: 'A free kick struck with almost no spin, so it moves late and unpredictably in the air.',
    context: 'setPiece',
    inputText: 'Aim dead centre, high power',
    steps: [
      { stick: { id: 'lstick', dirs: ['up'], press: 'hold', frame: 'absolute' }, label: 'Aim at the centre of the goal', detail: 'Dead centre rather than a corner.', holdMs: 1500 },
      { buttons: ['circle'], press: 'hold', label: 'High power', detail: 'A knuckleball needs pace to move.', holdMs: 1600 },
    ],
    difficulty: 'advanced',
    timing: 'Best from around the edge of the area or further out, where the ball has room to move.',
    positioning: 'Central positions. From a wide angle there is nothing to aim at.',
    whenToUse: ['Central free kicks from distance.', 'Against a keeper who reads curled free kicks well.'],
    mistakes: [
      'Aiming at a corner, which defeats the point. A knuckleball cannot be placed precisely.',
      'Not enough power, which gives a slow, straight ball the keeper catches.',
    ],
    example: 'Twenty five yards out and central. Aim just inside a post, maximum power, and let the movement do the rest.',
    verification: 'community', sources: ['fc27-controls-fifplay', 'fc27-controls-fifauteam'],
    note: 'The technique is consistently reported but EA has never documented free kick spin types. Practise it in the arena before trying it in a match.',
    tags: ['fc27', 'set pieces', 'free kicks'],
  },
];

import type { Move } from '../../types';

/*
  Attacking: movement, runs, crossing and breaking a defence down.

  EA restated several of these for FC 27: triggered curved runs, Pass and
  Follow, Avoidance at corners, the crossing rework, and the fact that manually
  triggered runs now stop after a limited distance unless you trigger again.
  Those entries are marked Official. The rest are carried over.
*/

export const ATTACKING: Move[] = [
  {
    id: 'fc27-attack-movement',
    game: 'fc27',
    section: 'attacking',
    title: 'Basic movement with the ball',
    aka: ['dribbling', 'carrying the ball', 'normal dribble'],
    summary:
      'Just the left stick, no sprint. Slower than you want and far more controlled than you expect.',
    context: 'attacking',
    inputText: 'Left stick only',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Move with the left stick',
        detail: 'Small touches, with the ball staying close to the feet.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['right'], frame: 'absolute' },
        label: 'Change direction freely',
        detail: 'Without sprint the player turns sharply. With sprint he does not.',
        holdMs: 1400,
      },
    ],
    difficulty: 'beginner',
    timing: 'Use it whenever a defender is within a few yards. Sprinting into pressure loses the ball.',
    positioning: 'Face the way you want to play. A player running sideways cannot pass forward well.',
    whenToUse: [
      'In tight midfield areas.',
      'Carrying the ball into space where nobody is chasing.',
      'Any time you need to be able to turn.',
    ],
    mistakes: [
      'Holding sprint permanently, which is the most common habit in the game and the most costly.',
      'Dribbling into a crowd instead of passing.',
      'Running across your own players and blocking their runs.',
    ],
    example:
      'You receive in midfield with a defender five yards away. No sprint, two small touches to open your body, and the forward pass is now on.',
    beginner: 'Take your thumb off R2 for a whole match. Your passing will improve without changing anything else.',
    advanced: 'The slow carry draws a defender in. That is often the point of it: you are not going anywhere, you are inviting him.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'dribbling', 'basics'],
  },
  {
    id: 'fc27-attack-sprint',
    game: 'fc27',
    section: 'attacking',
    title: 'Sprinting',
    aka: ['running', 'R2 sprint', 'knock and run'],
    summary:
      'Holding R2 pushes the ball further ahead and runs onto it. Fast in a straight line, useless in a tight space.',
    context: 'attacking',
    inputText: 'Hold R2',
    steps: [
      {
        buttons: ['r2'],
        press: 'hold',
        label: 'Hold R2 in open space',
        detail: 'The touches get longer and the player accelerates.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Release before you reach a defender',
        detail: 'Come off sprint a yard early so you can still turn when he arrives.',
        holdMs: 1500,
      },
    ],
    difficulty: 'beginner',
    timing: 'Sprint into space, never into a defender. Release before contact, not after.',
    positioning: 'Down the wings and into open channels. Sprinting centrally through midfield rarely works.',
    whenToUse: [
      'Running onto a through ball.',
      'Breaking away on a counterattack.',
      'Down the touchline with space in front.',
    ],
    mistakes: [
      'Holding R2 all the time, which makes every touch heavy and every turn impossible.',
      'Sprinting into a jockeying defender, which hands him the ball.',
      'Sprinting with a low stamina player late in a match.',
    ],
    example:
      'Through ball into the channel. Hold R2 to the edge of the box, release as the centre back closes, and finish with a controlled touch.',
    beginner: 'Sprint is for space. If there is a defender in front of you, let go.',
    advanced:
      'Short bursts beat continuous sprinting. Accelerating, releasing and accelerating again is far harder to defend than a constant run.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'dribbling', 'pace'],
  },
  {
    id: 'fc27-attack-agile-dribble',
    game: 'fc27',
    section: 'attacking',
    title: 'Close ball control',
    aka: ['agile dribbling', 'strafe dribble', 'tight dribbling'],
    summary:
      'Holding L1 while moving keeps the ball tight to the feet and lets the player move sideways while facing forward.',
    context: 'attacking',
    inputText: 'Hold L1 + left stick',
    steps: [
      {
        buttons: ['l1'],
        press: 'hold',
        label: 'Hold L1',
        detail: 'The player stays facing forward and the touches shorten.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'facing' },
        label: 'Move sideways across the defender',
        detail: 'Shifting side to side in front of a defender is how you find the gap.',
        holdMs: 1600,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Use it when a defender is set and jockeying, where pace will not get you past.',
    positioning: 'Facing the defender, a couple of yards away, with somewhere to go on both sides.',
    whenToUse: [
      'One on one against a jockeying defender.',
      'Tight spaces at the edge of the box.',
      'Holding the ball while a runner gets into position.',
    ],
    mistakes: [
      'Using it in open space where a sprint would be better.',
      'Strafing for so long that a second defender arrives.',
      'Holding L1 and expecting pace. This is a control tool, not a speed one.',
    ],
    example:
      'Winger faces a set full back. Strafe left and right twice to move him, then push the ball into the gap he has opened.',
    beginner: 'This gets you past defenders more reliably than any skill move, and needs no skill stars.',
    advanced:
      'Combine with a fake shot. The strafe sets the defender moving sideways and the fake shot takes him out entirely.',
    combinesWith: ['fc27-shot-fake'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'dribbling', 'close control'],
  },
  {
    id: 'fc27-attack-shield',
    game: 'fc27',
    section: 'attacking',
    title: 'Shielding the ball',
    aka: ['protect the ball', 'hold it up', 'back to goal'],
    summary:
      'L2 with your back to the defender puts your body between him and the ball, buying time for support to arrive.',
    context: 'attacking',
    inputText: 'Hold L2',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Hold L2 with your back to him',
        detail: 'The player widens his stance and shields.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['down-left'], frame: 'facing' },
        label: 'Roll away from him when support arrives',
        detail: 'Turn into the space he is not covering.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Shield the instant you receive with a defender behind you, before he can get round.',
    positioning: 'Body square across him, ball on the far foot.',
    whenToUse: [
      'Receiving as a striker with a centre back behind.',
      'Holding the ball in the corner to run down the clock.',
      'Buying a second for a midfielder to join.',
    ],
    mistakes: [
      'Shielding against a much stronger defender, who simply pushes through.',
      'Shielding for too long with no support coming.',
      'Turning into the defender rather than away from him.',
    ],
    example:
      'Long ball to your striker with a centre back tight behind. Shield, wait for the midfielder, lay it off, and spin into the space.',
    beginner: 'Shield, then pass. Shielding and then trying to dribble out rarely ends well.',
    advanced:
      'In the corner with a lead, shielding is the most effective way to waste time in the game.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'shielding', 'game management'],
  },
  {
    id: 'fc27-run-trigger',
    game: 'fc27',
    section: 'attacking',
    title: 'Player runs',
    aka: ['trigger a run', 'send a runner', 'L1 run'],
    summary:
      'A tap of L1 sends a teammate forward. In FC 27 that run now stops after a limited distance unless you trigger it again.',
    context: 'attacking',
    inputText: 'Tap L1',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Tap L1 to send a runner',
        detail: 'A nearby teammate breaks forward into space.',
        holdMs: 1300,
      },
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Tap again to keep him going',
        detail: 'New for FC 27: the run stops after a set distance unless you trigger it again, and you must still be near him.',
        holdMs: 1500,
      },
    ],
    difficulty: 'beginner',
    timing: 'Trigger before you need the pass, so he is already moving when the lane opens.',
    positioning: 'Works best when there is space ahead of the runner. Triggering into a packed box achieves nothing.',
    whenToUse: [
      'Setting up a through ball.',
      'Dragging a defender out of position.',
      'Giving yourself an option when you are about to be closed down.',
    ],
    mistakes: [
      'Triggering and passing in the same instant, before he has moved.',
      'Expecting the run to continue indefinitely, as it did in earlier editions.',
      'Triggering runs constantly, which leaves nobody holding a position.',
    ],
    example:
      'You get the ball in midfield. Tap L1 to send your striker, let him run three or four yards, then play the through ball into the gap he has created.',
    beginner: 'A through ball without a trigger is usually just a pass to the keeper. Trigger first.',
    advanced:
      'A run you never pass to is still useful: it pulls the defender who tracks it, and the space he leaves is often where the real pass goes.',
    combinesWith: ['fc27-pass-through', 'fc27-run-curved'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    note:
      'EA stated for FC 27 that manually triggered runs stop after a limited distance, and that you must trigger the command again while playing within range of the running player.',
    tags: ['attacking', 'runs', 'movement'],
  },
  {
    id: 'fc27-run-curved',
    game: 'fc27',
    section: 'attacking',
    title: 'Triggered curved runs',
    aka: ['curved run', 'bending run', 'L1 R1 run'],
    summary:
      'New in FC 27. Tapping L1 and R1 together sends a teammate on a curving run into space instead of a straight one.',
    context: 'attacking',
    inputText: 'Tap L1 + R1',
    steps: [
      {
        buttons: ['l1', 'r1'],
        press: 'tap',
        label: 'Tap L1 and R1 together',
        detail: 'The runner curves into open space rather than running straight.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Play the pass into the curve',
        detail: 'Aim where the curve is taking him, not where he started.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Trigger it earlier than a straight run. EA notes these runs may take longer to complete, so allow for that.',
    positioning:
      'Most useful for a winger curving infield, or a striker bending across the last defender to stay onside.',
    whenToUse: [
      'Beating an offside trap, where a curved run times better than a straight one.',
      'A winger coming inside off the shoulder of a full back.',
      'When straight runs keep being tracked easily.',
    ],
    mistakes: [
      'Passing immediately, before the curve has developed.',
      'Using curved runs when a straight run into obvious space would be quicker.',
      'Forgetting that the run, like any triggered run in FC 27, stops after a limited distance.',
    ],
    example:
      'Your winger is marked on the touchline. A curved run brings him inside and behind the full back, who was watching the touchline.',
    beginner: 'Learn the straight run first, then add this one as the variation.',
    advanced:
      'A curved run is much harder for a human defender to track than a straight one, because the tracking defender has to change direction too.',
    combinesWith: ['fc27-run-trigger', 'fc27-run-pass-and-follow'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    note: 'EA listed this input as "Tap L1 + R1" in the FC 27 gameplay deep dive, and said the run may take longer to complete.',
    tags: ['attacking', 'runs', 'new in fc27'],
  },
  {
    id: 'fc27-run-pass-and-follow',
    game: 'fc27',
    section: 'attacking',
    title: 'Pass and Follow',
    aka: ['pass and follow run', 'curved one two'],
    summary:
      'New in FC 27. The passer follows his own pass on a curved run, overlapping or cutting inside depending on the situation.',
    context: 'attacking',
    inputText: 'L1 + R1 + Cross',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim the pass',
        detail: 'Usually into a player with his back to goal who can return it.',
        holdMs: 1200,
      },
      {
        buttons: ['l1', 'r1', 'cross'],
        press: 'hold',
        label: 'L1 and R1 with Cross',
        detail: 'The pass goes, and the passer follows on a curving run rather than a straight one.',
        holdMs: 1600,
      },
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Steer the run around the defender',
        detail: 'The curve is what beats the defender tracking the straight line.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Give the run time. EA notes these runs may take longer to complete than a standard pass and go.',
    positioning: 'The receiver needs to be able to hold the ball for a moment while the curve develops.',
    whenToUse: [
      'Where a standard give and go is being read and tracked.',
      'A midfielder overlapping around a striker.',
      'Breaking into the box from midfield.',
    ],
    mistakes: [
      'Treating it as a faster version of pass and go. It is slower and more curved, not quicker.',
      'Using it in a tight space where the curve has nowhere to go.',
      'Expecting the return pass immediately.',
    ],
    example:
      'Midfielder plays into the striker and follows on a curve outside the centre back. The defender tracks the straight line, and the midfielder arrives in the box unmarked.',
    beginner: 'Learn the normal give and go first. This is the variation for when that stops working.',
    advanced:
      'Against an opponent who defends well against straight runs, the curve is the difference. Keep both available.',
    combinesWith: ['fc27-pass-give-and-go', 'fc27-run-curved'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    note: 'EA listed this input as "L1 + R1 + X" in the FC 27 gameplay deep dive and described it as similar to the existing Pass and Go.',
    tags: ['attacking', 'runs', 'new in fc27', 'combination'],
  },
  {
    id: 'fc27-run-manual',
    game: 'fc27',
    section: 'attacking',
    title: 'Manual runs',
    aka: ['player lock', 'controlling the runner', 'off the ball control'],
    summary:
      'Taking direct control of a player who does not have the ball, so you choose the run rather than the game choosing it.',
    context: 'attacking',
    inputText: 'L3 + R3 to lock onto a player, then the left stick',
    steps: [
      {
        buttons: ['l3', 'r3'],
        press: 'tap',
        label: 'Press both sticks to lock on',
        detail: 'You now control the off the ball player while the AI keeps the ball.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Make the run yourself',
        detail: 'Time it against the defensive line rather than relying on the AI.',
        holdMs: 1600,
      },
    ],
    difficulty: 'advanced',
    timing: 'Lock on early, while the ball is still being worked, so you have time to position the run.',
    positioning: 'Start from behind the defender and arrive beyond him, rather than standing offside and waiting.',
    whenToUse: [
      'Timing a run against a high line precisely.',
      'Attacking a cross from exactly the position you want.',
      'Pro Clubs and similar modes where you play one position.',
    ],
    mistakes: [
      'Locking on and forgetting the player with the ball, who then loses it.',
      'Running offside, which is easier to do manually than automatically.',
      'Using it in situations where a simple L1 trigger would have done the job.',
    ],
    example:
      'Ball on the wing, cross coming. Lock onto your striker, pull him away from the centre back towards the penalty spot, and arrive into space as the cross comes in.',
    beginner: 'Start with L1 triggered runs. Manual control is a later tool.',
    advanced:
      'In FC 27 attacking players no longer move automatically into the best position at corners. Manual positioning matters more this year than last.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    note: 'Player lock is listed as L3 + R3 by specialist references. Confirm the binding in the game controller settings, as it can be remapped.',
    tags: ['attacking', 'runs', 'manual'],
  },
  {
    id: 'fc27-attack-cross',
    game: 'fc27',
    section: 'attacking',
    title: 'Crossing',
    aka: ['cross', 'whipped ball', 'delivery'],
    summary:
      'Reworked for FC 27. Crosses are delivered into space rather than onto a chosen player, and your aim and power now decide where they land.',
    context: 'attacking',
    inputText: 'Square, with aim and power',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Send a runner into the box first',
        detail: 'Crosses now land in space. Somebody has to be attacking that space.',
        holdMs: 1300,
      },
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim the delivery area',
        detail: 'Near post, penalty spot or far post. The aim does the work now.',
        holdMs: 1400,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Cross with measured power',
        detail: 'Power sets how far it travels. Near post needs much less than far post.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Cross as the runner starts moving, not once he is standing in the box waiting.',
    positioning: 'From the wing with at least two runners attacking different areas of the box.',
    whenToUse: [
      'Wide space against a deep block.',
      'A tall striker against smaller defenders.',
      'When the middle is closed and the wings are open.',
    ],
    mistakes: [
      'Crossing into a crowded box with one striker and three defenders.',
      'Expecting the old assistance to find your striker. EA removed that, so a careless cross goes nowhere.',
      'Crossing from deep where the defence has time to set.',
    ],
    example:
      'Winger clear on the right, striker making a near post run. Aim near post, short power, and the cross arrives in the space ahead of the defender.',
    beginner: 'Aim and power are everything now. Practise the near post cross until the weight is consistent.',
    advanced:
      'EA said crosses were previously heavily assisted and are now much more affected by aim and power. Treat a cross as a pass into an area, exactly like a through ball.',
    combinesWith: ['fc27-shot-header', 'fc27-attack-low-cross'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['attacking', 'crossing', 'wide play'],
  },
  {
    id: 'fc27-attack-low-cross',
    game: 'fc27',
    section: 'attacking',
    title: 'Low cross',
    aka: ['driven low cross', 'low ball across'],
    summary:
      'A hard ball across the face of goal below head height. Harder to defend than a high cross because nobody can head it clear.',
    context: 'attacking',
    inputText: 'Square, tapped twice',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Aim across the six yard box',
        detail: 'Between the keeper and the defenders is the area you want.',
        holdMs: 1300,
      },
      {
        buttons: ['square'],
        press: 'double-tap',
        label: 'Tap Square twice',
        detail: 'The second tap keeps the ball low and hard.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Deliver from close to the byline, where the angle takes the defenders out of the picture.',
    positioning: 'Near the byline with a runner attacking the near post and another at the far post.',
    whenToUse: [
      'Reaching the byline past the full back.',
      'Against tall defenders who win every high ball.',
      'Fast runners arriving into the box.',
    ],
    mistakes: [
      'Low crossing from deep, where the first defender cuts it out every time.',
      'Too much power, which takes it past everyone and out.',
      'No runner at the near post, which is where a low cross is attacked.',
    ],
    example:
      'Winger beats the full back and reaches the byline. Low cross hard across the six yard box, and the striker arriving at the near post only has to touch it.',
    beginner: 'Get to the byline first. The low cross only works from there.',
    advanced:
      'With crossing reworked for FC 27 so delivery lands in space, the low cross across the goalmouth is a reliable pattern because the space it targets is always the same.',
    combinesWith: ['fc27-attack-cutback'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    note:
      'The double tap input is carried over from earlier editions and is not restated in EA’s FC 27 notes. Confirm it in the game controls menu or the practice arena.',
    tags: ['attacking', 'crossing', 'byline'],
  },
  {
    id: 'fc27-attack-cutback',
    game: 'fc27',
    section: 'attacking',
    title: 'Cutbacks',
    aka: ['pull back', 'cut back', 'square ball'],
    summary:
      'Reaching the byline and passing backwards to a runner at the penalty spot. The highest percentage chance in the game.',
    context: 'attacking',
    inputText: 'Cross, played backwards from the byline',
    steps: [
      {
        buttons: ['r2'],
        press: 'hold',
        label: 'Get to the byline',
        detail: 'Go past the defender and all the way to the line, not across the box.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['down-left'], frame: 'absolute' },
        label: 'Aim back towards the penalty spot',
        detail: 'Behind the defenders, who are all facing their own goal.',
        holdMs: 1400,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Short ground pass',
        detail: 'A simple pass. Low power, because the runner is close.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Cut it back as the runner arrives at the edge of the box, not before.',
    positioning:
      'The byline, with a midfielder arriving late at the penalty spot. The late arrival is the whole idea.',
    whenToUse: [
      'Any time you reach the byline.',
      'Against a deep block, where this is often the only clean chance available.',
      'When the defence has dropped so deep that everyone is behind the ball.',
    ],
    mistakes: [
      'Crossing high instead of cutting back, which lets the defenders head it clear.',
      'Having nobody arriving at the penalty spot.',
      'Cutting back too early, before the runner is there.',
    ],
    example:
      'Winger goes past the full back to the byline. Every defender is facing his own goal. The cutback finds the midfielder arriving at the penalty spot with an open goal.',
    beginner:
      'This is the single pattern worth building your attacks around. Get wide, get to the byline, pull it back.',
    advanced:
      'The cutback and first time finish is the strongest combination in the game. Trigger a late midfield run before you reach the byline so the runner is always there.',
    combinesWith: ['fc27-shot-first-time', 'fc27-run-trigger'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'crossing', 'chance creation'],
  },
  {
    id: 'fc27-attack-avoidance',
    game: 'fc27',
    section: 'attacking',
    title: 'Avoidance',
    aka: ['evasive movement', 'avoid contact', 'corner avoidance'],
    summary:
      'New in FC 27. Holding R1 in the window before a corner is delivered lets your player move through a crowded box without being blocked.',
    context: 'setPiece',
    inputText: 'Hold R1, in the window before a corner is delivered',
    steps: [
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Hold R1 in the box',
        detail: 'Your player becomes evasive and moves through the crowd rather than bumping into it.',
        holdMs: 1600,
      },
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Move into the space you want',
        detail: 'Find the gap before the delivery comes in.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Only usable in the window before a corner is delivered. Once the ball is in flight the window has gone.',
    positioning: 'Use it to get away from a marker and into the area where the delivery is aimed.',
    whenToUse: [
      'Attacking corners, to escape a marker in a packed box.',
      'Defending corners, to move into a blocking position.',
    ],
    mistakes: [
      'Expecting it to work in open play. EA documented it for corner kicks.',
      'Holding it without moving anywhere useful.',
      'Forgetting that you now have to find your own position, since players no longer move automatically to the best spot.',
    ],
    example:
      'Corner coming in. Hold R1, slip your striker out of the crowd towards the near post, and meet the delivery first.',
    beginner:
      'FC 27 gives you control of the box before a corner. Use it rather than waiting for the ball.',
    advanced:
      'Pair it with shielding: create the space first, then use Avoidance to move into it cleanly.',
    combinesWith: ['fc27-set-corner'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    note:
      'EA documented Avoidance as "Hold R1" and described it in the corner kick section only. The notes do not say whether it works in other situations.',
    tags: ['attacking', 'set pieces', 'new in fc27'],
  },
  {
    id: 'fc27-attack-positioning',
    game: 'fc27',
    section: 'attacking',
    title: 'Attacking positioning',
    aka: ['where to stand', 'attacking shape', 'occupying space'],
    summary:
      'Width, depth and somebody between the lines. Attacks fail far more often from bad shape than from bad passing.',
    context: 'attacking',
    inputText: 'No button. Shape, and L1 to move runners.',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Hold the width',
        detail: 'A winger on each touchline stretches the defence and opens the middle.',
        holdMs: 1500,
      },
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Put somebody between the lines',
        detail: 'A player between their midfield and defence is the hardest man to mark.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Get the shape before you attack. Shape first, ball second.',
    positioning:
      'Wingers wide, a striker on the last defender, a midfielder between the lines, and one holding midfielder behind the ball.',
    whenToUse: ['Every attack, and particularly against an organised defence.'],
    mistakes: [
      'Everyone drifting towards the ball, which lets one defender mark two players.',
      'No width, which lets a narrow defence cover everything.',
      'Everybody forward, which turns every lost ball into a counterattack against you.',
    ],
    example:
      'You keep running into a wall centrally. Hold both wingers on the touchlines, and suddenly the two centre backs are defending the whole width alone.',
    beginner: 'Keep one winger wide at all times. One habit, big difference.',
    advanced:
      'FC 27 improved creative runs so AI attackers consider space, defensive positioning and the offside line. Giving them a sensible shape to run from makes those runs far better.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['attacking', 'positioning', 'shape'],
  },
  {
    id: 'fc27-attack-create-space',
    game: 'fc27',
    section: 'attacking',
    title: 'Creating space',
    aka: ['making space', 'dragging defenders', 'decoy runs'],
    summary:
      'Space is made by moving defenders, not by finding gaps. A run you never pass to is often the one that creates the goal.',
    context: 'attacking',
    inputText: 'Tap L1 for decoy runs, Square to switch play',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Send a decoy run',
        detail: 'The defender tracking him leaves the space you actually want.',
        holdMs: 1400,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Attack the space he left',
        detail: 'Switch the ball, or play into the gap the tracking defender vacated.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Make the decoy run first and use the space a beat later, while the defender is still moving.',
    positioning: 'Two attackers close enough that one defender has to choose between them.',
    whenToUse: [
      'Against a well organised defence with no obvious gaps.',
      'Breaking down a deep block.',
      'Any time the direct route is closed.',
    ],
    mistakes: [
      'Looking for space that already exists rather than making it.',
      'Passing to the decoy, which defeats the purpose.',
      'Moving one player while everybody else stands still.',
    ],
    example:
      'No gap centrally. Send your striker into the right channel: the centre back follows, and your midfielder runs into the space where that centre back was.',
    beginner: 'Trigger a run even when you do not intend to pass to it. Watch what the defence does.',
    advanced:
      'The best attacks are two movements: one to move the defence, one to exploit it. Decide which is which before you start.',
    combinesWith: ['fc27-run-trigger', 'fc27-pass-switch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'space', 'movement'],
  },
  {
    id: 'fc27-attack-counter',
    game: 'fc27',
    section: 'attacking',
    title: 'Counterattacks',
    aka: ['counter', 'breaking quickly', 'transition'],
    summary:
      'Winning the ball with their defence out of shape. Go forward in the first three seconds or the chance has gone.',
    context: 'attacking',
    inputText: 'Triangle or L1 + Triangle, immediately',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Trigger runners the moment you win it',
        detail: 'Before you even look up. Speed is the entire advantage.',
        holdMs: 1300,
      },
      {
        buttons: ['triangle'],
        press: 'tap',
        label: 'Forward pass immediately',
        detail: 'The first pass must go forward. A sideways pass ends the counter.',
        holdMs: 1400,
      },
      {
        buttons: ['r2'],
        press: 'hold',
        label: 'Run at the space',
        detail: 'Their defenders are facing the wrong way. Run at them before they turn.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'The window is roughly three seconds. After that they are organised and it is a normal attack again.',
    positioning: 'Keep one striker high at all times so the forward pass always has a target.',
    whenToUse: [
      'Immediately after winning the ball in your own half.',
      'Against an opponent who attacks with everybody.',
      'When you are behind and need a quick goal.',
    ],
    mistakes: [
      'Passing sideways or backwards first, which gives them time to recover.',
      'Taking too many touches before the forward pass.',
      'Having nobody forward, so there is nothing to counter with.',
    ],
    example:
      'You win the ball on the edge of your box with six of their players ahead of the ball. One trigger, one through ball, and your striker is running at one defender.',
    beginner:
      'The first pass forward is the whole skill. Practise looking up before the ball arrives.',
    advanced:
      'FC 27 reduced AI auto tackling in Competitive, so recovering defenders are less likely to win the ball back on their own. Counterattacks are more rewarding this year.',
    combinesWith: ['fc27-pass-through', 'fc27-attack-sprint'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['attacking', 'counter', 'transition'],
  },
  {
    id: 'fc27-attack-break-lines',
    game: 'fc27',
    section: 'attacking',
    title: 'Breaking defensive lines',
    aka: ['line breaking pass', 'playing through the lines', 'splitting the defence'],
    summary:
      'A pass that takes a whole line of players out of the game at once. One of these beats twenty sideways passes.',
    context: 'attacking',
    inputText: 'Triangle or R1 + Cross, into a player between the lines',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Find the player between the lines',
        detail: 'Between their midfield and defence, where nobody is clearly responsible for him.',
        holdMs: 1400,
      },
      {
        buttons: ['r1', 'cross'],
        press: 'hold',
        label: 'Drive it into his feet',
        detail: 'Fast, so the midfielder cannot step back into the lane.',
        holdMs: 1500,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Then play forward immediately',
        detail: 'The advantage lasts one touch. Use it.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing: 'Play it as their midfield steps forward, which is when the gap behind them opens.',
    positioning: 'You need somebody standing in that gap. Without him there is no line breaking pass.',
    whenToUse: [
      'Against a team with a gap between midfield and defence.',
      'When sideways passing is achieving nothing.',
      'Against a press, where the gap behind it is largest.',
    ],
    mistakes: [
      'Nobody occupying the space between the lines.',
      'Playing the pass too slowly, so it is cut out.',
      'The receiver turning into pressure instead of laying it off.',
    ],
    example:
      'Their midfield steps up to press your centre back. You drive it into the attacking midfielder standing behind them: four players are now out of the game and you are running at the back four.',
    beginner: 'Look for the player standing between their midfield and defence. He is usually free.',
    advanced:
      'With FC 27 through passes following your aim exactly, a line breaking pass needs a deliberate aim at the receiver rather than a hopeful nudge forward.',
    combinesWith: ['fc27-pass-driven', 'fc27-pass-through'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['attacking', 'passing', 'build-up'],
  },
  {
    id: 'fc27-attack-deep-block',
    game: 'fc27',
    section: 'attacking',
    title: 'Attacking against a deep block',
    aka: ['breaking down a parked bus', 'low block', 'they sit deep'],
    summary:
      'Ten men behind the ball and no space to run into. The answers are width, patience, cutbacks and making them come out.',
    context: 'attacking',
    inputText: 'Square to switch, then a cutback from the byline',
    steps: [
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Switch the ball side to side',
        detail: 'Make the block slide. Gaps appear at the edges when it moves.',
        holdMs: 1400,
      },
      {
        buttons: ['r2'],
        press: 'hold',
        label: 'Attack the byline on the weak side',
        detail: 'Get outside them rather than trying to pass through them.',
        holdMs: 1500,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Cut it back behind the defence',
        detail: 'Every defender is facing his own goal. The pull back is the chance.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'There is no hurry. A deep block punishes impatience far more than it punishes slow build-up.',
    positioning: 'Maximum width, a runner at the far post, and a midfielder arriving late at the penalty spot.',
    whenToUse: [
      'An opponent protecting a lead.',
      'Any team that drops everybody behind the ball.',
    ],
    mistakes: [
      'Shooting from distance every time the attack stalls.',
      'Forcing through balls into a crowd when there is no space behind.',
      'Committing everybody forward and conceding the counterattack.',
    ],
    example:
      'They sit on a one goal lead. Three switches, then your winger gets to the byline on the far side and cuts it back to the midfielder arriving unmarked.',
    beginner:
      'Width and cutbacks. Those two ideas beat a deep block more often than anything clever.',
    advanced:
      'A deep block is beaten at the edges, not through the middle. There is no space behind, so create it beside them instead.',
    combinesWith: ['fc27-attack-cutback', 'fc27-pass-switch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['attacking', 'deep block', 'patience'],
  },
  {
    id: 'fc27-attack-let-ball-run',
    game: 'fc27',
    section: 'attacking',
    title: 'Let the ball run',
    aka: ['dummy', 'let it run', 'step over the ball'],
    summary:
      'Letting a pass run through your player’s legs to a teammate behind, which takes the nearest defender out of the play.',
    context: 'attacking',
    inputText: 'Hold R1 with the left stick in the ball’s direction, as the pass arrives',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Point the way the ball is travelling',
        detail: 'The player steps over it instead of controlling it.',
        holdMs: 1400,
      },
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Hold R1 as it reaches him',
        detail: 'The ball runs through to the player behind.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Hold it just before the ball reaches the player, not after.',
    positioning: 'Needs a teammate in line behind the receiver, running onto the same ball.',
    whenToUse: [
      'A pass across the box with a second attacker arriving behind.',
      'Beating a defender who has committed to the first receiver.',
    ],
    mistakes: [
      'Dummying with nobody behind, which gives the ball away.',
      'Timing it late, so the player controls it anyway.',
      'Using it where a simple touch was safer.',
    ],
    example:
      'Low cross into the near post. Your striker lets it run through his legs and the midfielder arriving behind him has the whole goal.',
    beginner: 'Rarely needed. Learn the cutback first.',
    advanced: 'The dummy works because the defender reacts to the first player. It is a decoy with the ball.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    note: 'Specialist references list this as R1 with the left stick away from the player. Confirm in the practice arena.',
    tags: ['attacking', 'deception', 'combination'],
  },
];

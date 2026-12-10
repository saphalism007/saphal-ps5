import type { Move } from '../../types';

/*
  The Passing Academy.

  FC 27 changed passing in two ways EA stated directly: through passes no
  longer steer toward an open lane away from your aim, and dinked passes are
  fully manual. Both make the left stick matter far more than it used to, so
  every entry here treats aim and power as part of the input, not an afterthought.
*/

export const PASSING: Move[] = [
  {
    id: 'fc27-pass-ground',
    game: 'fc27',
    section: 'passing',
    title: 'Ground pass',
    aka: ['short pass', 'normal pass', 'simple pass'],
    summary:
      'The pass you will play more than every other pass combined. Aim with the left stick, and let go of the button early.',
    context: 'attacking',
    inputText: 'Cross',
    steps: [
      {
        buttons: ['lstick'],
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Point at the receiver',
        detail: 'The pass goes where the stick points, not where the nearest player happens to stand.',
        holdMs: 1200,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Tap Cross',
        detail: 'A short tap. Holding it longer adds power, which is what overhits a six yard pass.',
        holdMs: 1100,
      },
    ],
    difficulty: 'beginner',
    timing:
      'Pass before the defender closes, not as he arrives. If you can see the pass, you have already waited slightly too long.',
    positioning:
      'Play it to the receiver’s far foot, the one away from the nearest defender, so his first touch takes him clear.',
    whenToUse: [
      'Building out from the back with no pressure on the ball.',
      'Keeping the ball while your runners get into position.',
      'Any time a through ball would be ambitious and losing the ball would be costly.',
    ],
    mistakes: [
      'Holding Cross too long. Power scales with how long you hold it, and an overhit short pass is the most common way to concede possession in your own half.',
      'Passing into the defender’s body rather than past him. Aim slightly ahead of the receiver.',
      'Playing the pass while your player is still turning. Let the body come round first, or the pass leaks sideways.',
    ],
    example:
      'Centre back on the ball, opponent pressing the striker. Point at the full back and tap. You have moved the ball out of danger and made the presser run twenty yards for nothing.',
    beginner: 'Count it as a tap, not a press. If the ball travels further than you meant, you held it too long.',
    advanced:
      'With pass assistance lowered, the ground pass becomes a precision tool: you can pass into space a defender cannot reach rather than at a player he can intercept.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['passing', 'basics', 'possession'],
  },
  {
    id: 'fc27-pass-through',
    game: 'fc27',
    section: 'passing',
    title: 'Through ball',
    aka: ['threaded pass', 'killer ball', 'through pass'],
    summary:
      'A ground pass played into space ahead of a runner. In FC 27 it follows your aim strictly, so where you point is where it goes.',
    context: 'attacking',
    inputText: 'Triangle',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Trigger the run first',
        detail: 'Tap L1 to send a teammate. A through ball with nobody running is just a pass to the keeper.',
        holdMs: 1100,
      },
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim into the gap',
        detail: 'Point between the two defenders, not at the runner. The ball goes exactly where you point.',
        holdMs: 1200,
      },
      {
        buttons: ['triangle'],
        press: 'tap',
        label: 'Tap Triangle',
        detail: 'Short tap for a short gap, longer for a bigger one. Power is distance.',
        holdMs: 1200,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Release as the runner draws level with the last defender. Earlier and he is offside, later and the defender has already turned and recovered.',
    positioning:
      'The passer wants to be facing forward and square to the gap. Playing a through ball off the back foot while turning is where most of them end up at a defender.',
    whenToUse: [
      'A defence holding a high line with space behind.',
      'A fast striker against slow centre backs.',
      'The moment a defender steps up to press and leaves a gap beside him.',
    ],
    mistakes: [
      'Aiming at the runner rather than at the space in front of him. FC 27 removed the assistance that used to correct this for you, so the pass now goes straight at the defender.',
      'Too much power. A heavy through ball runs through to the keeper. Shorter than feels right is usually right.',
      'Firing it the instant you trigger the run, before the runner has moved into the gap.',
    ],
    example:
      'Opponent pushes up after a corner. Tap L1 for your striker, point into the channel between centre back and full back, short tap on Triangle. He runs onto it in his stride with the keeper to beat.',
    beginner:
      'Practise this one with the run trigger. Through balls fail far more often because nobody was running than because the pass was bad.',
    advanced:
      'Against a deep block there is no space to thread. Switch to a lofted through ball over the top, or go around the outside, rather than forcing the same pass into a crowd.',
    combinesWith: ['fc27-run-trigger', 'fc27-pass-lobbed-through'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    note:
      'EA stated for FC 27 that ground and lobbed through passes no longer steer toward open lanes away from your aim. If you learned this in an earlier edition, your aim now has to be deliberate.',
    tags: ['passing', 'attacking', 'through ball', 'space'],
  },
  {
    id: 'fc27-pass-lobbed-through',
    game: 'fc27',
    section: 'passing',
    title: 'Lobbed through ball',
    aka: ['over the top', 'chipped through ball', 'lofted through pass'],
    summary:
      'Lifts the through ball over a defensive line instead of threading it between them. The answer to a high line that closes the ground lanes.',
    context: 'attacking',
    inputText: 'L1 + Triangle',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Trigger the run',
        detail: 'Send the striker before you lift the ball, so he is moving as it travels.',
        holdMs: 1000,
      },
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim over the line',
        detail: 'Point at the grass behind the defenders, not at the striker’s feet.',
        holdMs: 1000,
      },
      {
        buttons: ['l1', 'triangle'],
        press: 'hold',
        label: 'Hold L1 and press Triangle',
        detail: 'L1 lifts it. Keep the tap on Triangle short: this pass carries further than you expect.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Play it a beat earlier than a ground through ball. The ball spends time in the air, so the runner needs that head start.',
    positioning:
      'Best from a central midfielder with the whole line in front of him. From wide it becomes a cross, and a bad one.',
    whenToUse: [
      'The opponent is holding a high line and pressing hard.',
      'The ground lanes are blocked but the space behind is empty.',
      'Your striker is quicker than the last defender.',
    ],
    mistakes: [
      'Too much power, so the keeper collects it comfortably. This is the single most common error with this pass.',
      'Using it against a deep block, where there is no space behind to aim at.',
      'Playing it to a slow striker who loses the footrace anyway.',
    ],
    example:
      'They commit everyone forward chasing an equaliser. Trigger the striker, point beyond the last man, short L1 and Triangle. One pass has taken their entire defence out of the game.',
    beginner: 'Underhit it on purpose until you learn the weight. A short one can still be chased; a long one never can.',
    advanced:
      'Watch the keeper’s starting position. Against a keeper playing high, aim wider so the striker reaches it first.',
    combinesWith: ['fc27-run-trigger', 'fc27-pass-through'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    note: 'EA confirmed lobbed through passes also follow your directional input in FC 27 rather than steering themselves.',
    tags: ['passing', 'attacking', 'high line', 'space'],
  },
  {
    id: 'fc27-pass-driven',
    game: 'fc27',
    section: 'passing',
    title: 'Driven pass',
    aka: ['firm pass', 'driven ground pass'],
    summary:
      'A hard, low, fast ground pass. Travels quicker than a normal pass, which is exactly what you want when a defender is reading you.',
    context: 'attacking',
    inputText: 'R1 + Cross',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['right'], frame: 'absolute' },
        label: 'Aim',
        detail: 'Driven passes punish bad aim harder, because they arrive before anyone can adjust.',
        holdMs: 1000,
      },
      {
        buttons: ['r1', 'cross'],
        press: 'hold',
        label: 'Hold R1 and press Cross',
        detail: 'The pass fires low and fast. Keep the Cross tap short unless the distance is long.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Use it when a passing lane will only be open for a moment. Speed is the whole point.',
    positioning:
      'Works best played forward or square into a player who is facing you. Into a player facing away, the pace makes control difficult.',
    whenToUse: [
      'Breaking a press, where a normal pass would be read and cut out.',
      'Switching into midfield quickly.',
      'Feeding a striker who is being tracked closely and needs the ball now.',
    ],
    mistakes: [
      'Driving a pass into a player with his back to goal and a defender on him. The pace makes the first touch bounce away.',
      'Using it for every pass. It is louder and harder to control than a normal pass, so save it for when speed matters.',
    ],
    example:
      'Their midfielder is stepping into the passing lane. A driven pass beats him to the spot; a normal pass would be intercepted.',
    beginner: 'Learn the normal pass first. Add this once you can see interceptions coming.',
    advanced:
      'A driven pass into a one touch layoff is the fastest way to turn defence into attack, because neither pass gives the defence time to shift.',
    combinesWith: ['fc27-pass-one-touch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'press resistance', 'tempo'],
  },
  {
    id: 'fc27-pass-lofted',
    game: 'fc27',
    section: 'passing',
    title: 'Lofted pass',
    aka: ['high pass', 'long ball', 'lob pass'],
    summary:
      'Lifts the ball into the air to a player. The same button crosses from wide areas, so context decides what it becomes.',
    context: 'attacking',
    inputText: 'Square',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim at the target',
        detail: 'For a lofted pass to feet, aim at the player. For a switch, aim ahead of him.',
        holdMs: 1100,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Press Square, with power',
        detail: 'Hold longer for distance. Judging this hold is most of the skill.',
        holdMs: 1300,
      },
    ],
    difficulty: 'beginner',
    timing:
      'Play it when the receiver has already started moving, so he meets the ball instead of waiting under it with a defender arriving.',
    positioning:
      'Needs a target who can win it, or space for him to run into. A lofted pass to a small striker marked by a tall centre back is a gift.',
    whenToUse: [
      'Switching the ball across the pitch to the free winger.',
      'Clearing a press by going over the top of it.',
      'Finding a tall striker who wins headers.',
    ],
    mistakes: [
      'Floating it to a marked player. In the air, the defender usually wins.',
      'Misjudging the hold, so it sails out for a goal kick.',
      'Using it as an escape every time you are pressed. It gives the ball back more often than it relieves pressure.',
    ],
    example:
      'They have shifted everyone to your right. Aim at the far touchline and hold Square a little longer: the ball travels while their shape does not.',
    beginner:
      'Practise the hold length in the practice arena. Half a second is a short switch, a full second is the far wing.',
    advanced:
      'A lofted pass aimed into space ahead of a winger is far stronger than one aimed at him, because he collects it running and the full back has to turn.',
    combinesWith: ['fc27-pass-switch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'switching', 'long ball'],
  },
  {
    id: 'fc27-pass-driven-lofted',
    game: 'fc27',
    section: 'passing',
    title: 'Driven lofted pass',
    aka: ['driven cross', 'whipped pass', 'driven high pass'],
    summary:
      'A flatter, faster ball in the air. It arrives quickly and dips, which gives defenders less time to set themselves.',
    context: 'attacking',
    inputText: 'R1 + Square',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim',
        detail: 'Flatter trajectory means aim matters more than with a floated ball.',
        holdMs: 1000,
      },
      {
        buttons: ['r1', 'square'],
        press: 'hold',
        label: 'Hold R1 and press Square',
        detail: 'The ball travels faster and lower than a normal lofted pass.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Release while the receiver is still arriving, because this ball gets there sooner than a floated one.',
    positioning: 'Most useful from wide areas into the box, and for fast switches that must beat a shifting defence.',
    whenToUse: [
      'Crossing to a striker attacking the near post.',
      'Switching play quickly when the opponent is sliding across to cover.',
      'Any high ball where hang time would let defenders recover.',
    ],
    mistakes: [
      'Using it to a static target, who cannot react in time.',
      'Driving it into a crowded six yard box, where the first defender simply heads it clear.',
    ],
    example:
      'Winger clear on the right, striker making a near post run. Driven cross arrives before the centre back can set his feet.',
    beginner: 'Think of it as the cross for a near post run, and the floated one for a far post run.',
    advanced:
      'EA reworked crossing in FC 27 so that aim and power matter much more and crosses land in space rather than on a chosen player. Driven delivery into a near post run suits that change well.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['passing', 'crossing', 'switching'],
  },
  {
    id: 'fc27-pass-dinked',
    game: 'fc27',
    section: 'passing',
    title: 'Dinked pass',
    aka: ['chipped pass', 'scooped pass'],
    summary:
      'A small lift over an outstretched leg, landing at a teammate’s feet. Fully manual in FC 27, so aim and power are entirely yours.',
    context: 'attacking',
    inputText: 'L1 + Cross, or L1 + Triangle for a dinked through pass',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Aim precisely',
        detail: 'Nothing corrects this pass for you. Where you point is where it lands.',
        holdMs: 1200,
      },
      {
        buttons: ['l1', 'cross'],
        press: 'hold',
        label: 'Hold L1 and press Cross',
        detail: 'A very short tap. This pass needs to travel a few yards, not twenty.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing: 'Use it the moment a defender commits to a block or a slide. The ball goes over the leg he has just stuck out.',
    positioning: 'Short range. Over one defender to a teammate close by, not across the pitch.',
    whenToUse: [
      'A defender is standing in the passing lane with his leg out.',
      'Tight spaces in midfield where a ground pass gets blocked.',
      'Feeding a striker between two defenders standing close together.',
    ],
    mistakes: [
      'Too much power, which turns a delicate dink into a lofted pass to nobody.',
      'Expecting the old assistance to help. EA made these fully manual for FC 27, so an inaccurate aim now simply misses.',
      'Using it when a normal pass would work. The risk is only worth it when the ground is blocked.',
    ],
    example:
      'Their holding midfielder steps across to intercept. A dink over his leg puts your attacking midfielder through with the defence still flat.',
    beginner:
      'Leave this one until your ground passing is reliable. It is the most demanding pass in the game now that it is fully manual.',
    advanced:
      'Pair it with a triggered run: the defender steps to cut the ground lane, and the dink goes over exactly where he stepped from.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    note:
      'EA stated for FC 27 that ground and through dinked passes are now fully manual, and that success depends on your aim and power.',
    tags: ['passing', 'tight space', 'manual'],
  },
  {
    id: 'fc27-pass-one-touch',
    game: 'fc27',
    section: 'passing',
    title: 'One touch passing',
    aka: ['first time pass', 'one time pass'],
    summary:
      'Pressing pass before the ball arrives, so your player plays it first time. The fastest way to move a defence that has no time to shift.',
    context: 'attacking',
    inputText: 'Cross, pressed while the ball is still travelling',
    steps: [
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'First pass goes out',
        detail: 'Play the ball to a teammate as normal.',
        holdMs: 1100,
      },
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Aim the next one while the ball travels',
        detail: 'Point where the second pass is going before the first one has arrived.',
        holdMs: 1100,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Tap Cross before it arrives',
        detail: 'The receiver plays it first time. No touch, no pause, no time for the defence.',
        holdMs: 1300,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Press as the ball is roughly two thirds of the way there. Too early and the input is lost, too late and he takes a touch first.',
    positioning:
      'Needs a third player already in position. One touch passing is a three player idea, not a two player one.',
    whenToUse: [
      'Playing out of a press, where a touch would let the presser arrive.',
      'Quick combinations around the edge of the box.',
      'Any time a defence is sliding across and you want to arrive before it does.',
    ],
    mistakes: [
      'One touch passing into pressure with nobody free. Speed does not help if the next man is marked.',
      'Pressing far too early, so the input never registers.',
      'Using one touch passes when you have time. A touch to settle the ball is often the better choice.',
    ],
    example:
      'Midfielder to striker, striker first time into the onrushing midfielder. Two passes, no touches, and the defence is still facing the wrong way.',
    beginner: 'Start with two in a row before trying longer chains.',
    advanced:
      'A first time pass out of a one two is the cleanest way to break a line, because the defender has committed to the first ball.',
    combinesWith: ['fc27-pass-give-and-go', 'fc27-pass-driven'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'tempo', 'combination'],
  },
  {
    id: 'fc27-pass-give-and-go',
    game: 'fc27',
    section: 'passing',
    title: 'Give and go',
    aka: ['one two', 'pass and go', 'wall pass'],
    summary:
      'Pass, then immediately run. The passer becomes the runner, which is the problem no defender solves cleanly.',
    context: 'attacking',
    inputText: 'L1 + Cross',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim at the wall player',
        detail: 'Usually a striker or midfielder with his back to goal.',
        holdMs: 1000,
      },
      {
        buttons: ['l1', 'cross'],
        press: 'hold',
        label: 'Hold L1 and press Cross',
        detail: 'The pass goes, and the player who made it immediately runs forward.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Steer the run past the defender',
        detail: 'You still control the runner. Take him around the defender’s blind side.',
        holdMs: 1300,
      },
    ],
    difficulty: 'intermediate',
    timing: 'The return pass should come immediately. Any delay lets the defender recover and the move dies.',
    positioning:
      'Works best when the wall player is being marked tightly, because the defender is watching him and not the runner.',
    whenToUse: [
      'Breaking through a compact midfield.',
      'Beating a full back on the overlap.',
      'Getting into the box when a straight pass is covered.',
    ],
    mistakes: [
      'Giving and going into a crowd. The run needs somewhere to go.',
      'Forgetting to steer the run, so your player jogs straight into the defender.',
      'Holding the return pass too long. The window is a moment, not a plan.',
    ],
    example:
      'Midfielder plays into the striker and runs past him. The centre back follows the striker, and the midfielder is through on goal.',
    beginner:
      'This is the easiest attacking combination to learn and one of the most effective. Learn it before any skill move.',
    advanced:
      'FC 27 adds Pass and Follow, where the passer makes a curved run instead of a straight one. Against a defender who tracks straight runs well, the curved version is harder to follow.',
    combinesWith: ['fc27-run-pass-and-follow', 'fc27-pass-one-touch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['passing', 'combination', 'movement'],
  },
  {
    id: 'fc27-pass-triangle',
    game: 'fc27',
    section: 'passing',
    title: 'Triangle passing',
    aka: ['third man run', 'triangles', 'rotations'],
    summary:
      'Three players, three passing angles, so there is always a forward option and always a safe one. This is what possession football actually is.',
    context: 'attacking',
    inputText: 'Cross, repeatedly, with L1 runs between them',
    steps: [
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Pass to the second player',
        detail: 'The first side of the triangle.',
        holdMs: 1000,
      },
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Send the third player',
        detail: 'While the ball travels, trigger the run that makes the third angle.',
        holdMs: 1000,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Pass to the third player',
        detail: 'The defender who stepped to the second player is now out of the picture.',
        holdMs: 1200,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Move the ball before the pressing player arrives, not after. A triangle works because the ball is always one pass ahead of the press.',
    positioning:
      'Keep the three players at different distances and angles. Three players in a straight line is not a triangle and one defender covers all of them.',
    whenToUse: [
      'Controlling a game you are winning.',
      'Working the ball through midfield against a pressing opponent.',
      'Any time you want to make the opponent chase rather than force a risky pass.',
    ],
    mistakes: [
      'Passing side to side without the third angle, which is just two players under pressure.',
      'Standing still between passes. The triangle only works because players move after passing.',
      'Forcing a forward pass when the safe side of the triangle is wide open.',
    ],
    example:
      'Centre back, holding midfielder, full back. The ball goes back and sideways twice, their striker gives up pressing, and the full back now has twenty yards to run into.',
    beginner:
      'Just make sure you always have two options before you receive. Everything else follows from that.',
    advanced:
      'The third man run is the point: the player who receives the second pass is rarely the one who ends up with the ball in space.',
    combinesWith: ['fc27-pass-give-and-go', 'fc27-run-trigger'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'possession', 'midfield'],
  },
  {
    id: 'fc27-pass-under-pressure',
    game: 'fc27',
    section: 'passing',
    title: 'Passing under pressure',
    aka: ['playing out of pressure', 'press resistance'],
    summary:
      'Not a single input but a habit: shield, turn away from the presser, and pass before he arrives rather than as he arrives.',
    context: 'attacking',
    inputText: 'L2 to shield, then Cross or R1 + Cross',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Hold L2 to shield',
        detail: 'Puts your body between the defender and the ball, and buys the half second you need.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['down-left'], frame: 'facing' },
        label: 'Turn away from the pressure',
        detail: 'Always open out away from the defender, never across him.',
        holdMs: 1200,
      },
      {
        buttons: ['r1', 'cross'],
        press: 'hold',
        label: 'Driven pass out',
        detail: 'Faster than a normal pass, so the covering defender cannot step into the lane.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Decide where the ball is going before you receive it. Under pressure, thinking after the first touch is already too late.',
    positioning:
      'Receive side on, not with your back flat to goal. Side on lets you see the next pass and turn either way.',
    whenToUse: [
      'Against an opponent who presses constantly.',
      'Receiving in midfield with a defender behind you.',
      'Playing out from the back when they push their striker onto your centre backs.',
    ],
    mistakes: [
      'Panicking into a lofted pass. It gives the ball straight back and invites the next wave.',
      'Taking a touch into the presser rather than away from him.',
      'Dribbling out of pressure when a simple pass to the free man was on.',
    ],
    example:
      'Their striker presses your centre back. Shield, open out to the side he is not covering, and drive it into the full back who now has the whole wing.',
    beginner: 'Learn one thing first: look for the free man before the ball reaches you.',
    advanced:
      'FC 27 reduced AI auto tackling in Competitive, so a pressing opponent now has to switch and defend manually. That means the covering players are less sharp, and playing out is more rewarding than it was.',
    combinesWith: ['fc27-pass-driven', 'fc27-attack-shield'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['passing', 'press resistance', 'build-up'],
  },
  {
    id: 'fc27-pass-switch',
    game: 'fc27',
    section: 'passing',
    title: 'Switching play',
    aka: ['switch the ball', 'change the point of attack', 'wing to wing'],
    summary:
      'Moving the ball from one wing to the other faster than the opponent can shift across. The simplest way to create space without beating anybody.',
    context: 'attacking',
    inputText: 'Square for a lofted switch, or R1 + Square for a driven one',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Aim at the far side',
        detail: 'Aim ahead of the free player so he runs onto it, not at his feet.',
        holdMs: 1200,
      },
      {
        buttons: ['r1', 'square'],
        press: 'hold',
        label: 'Driven switch',
        detail: 'R1 and Square keeps it flat and fast, so it arrives before the defence slides.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Switch when the opponent has committed to one side. The moment their full back steps infield is the moment to go.',
    positioning:
      'You need a winger holding the far touchline. If both wingers come inside, there is nobody to switch to.',
    whenToUse: [
      'The opponent has crowded one side of the pitch.',
      'You have been passing sideways in midfield with no way through.',
      'Against a narrow formation that defends centrally.',
    ],
    mistakes: [
      'Switching into a marked player, which just moves the problem.',
      'Taking too long. By the third sideways pass they have already shifted.',
      'Floating it so slowly that the full back recovers before it lands.',
    ],
    example:
      'They have four players around your right winger. One driven switch and your left winger is one on one with twenty yards of grass.',
    beginner:
      'Keep one winger wide at all times. The switch only exists if somebody is standing in the space.',
    advanced:
      'Switch early rather than late. The best switch comes before the opponent fully commits, because they are still moving when the ball arrives.',
    combinesWith: ['fc27-pass-lofted', 'fc27-pass-driven-lofted'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'switching', 'space'],
  },
  {
    id: 'fc27-pass-into-space',
    game: 'fc27',
    section: 'passing',
    title: 'Passing into space',
    aka: ['pass to space', 'pass ahead of the runner'],
    summary:
      'Aiming at the grass rather than at the player. In FC 27 this matters more than it ever has, because the game no longer corrects your aim for you.',
    context: 'attacking',
    inputText: 'Cross or Triangle, aimed at open grass',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Point at the space, not the player',
        detail: 'Aim where he will be in a second, not where he is now.',
        holdMs: 1400,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Pass with the weight to reach it',
        detail: 'Slightly more power than a pass to feet, because the ball has further to travel.',
        holdMs: 1300,
      },
    ],
    difficulty: 'advanced',
    timing: 'Pass as the run begins, not once it is complete. A pass into space is a prediction.',
    positioning: 'The receiver should be moving. Passing into space for a stationary player just gives the ball away.',
    whenToUse: [
      'A defender is tight to your teammate, so the space beside him is free even though he is not.',
      'A winger running the channel outside the full back.',
      'Any time the man is marked but the grass is not.',
    ],
    mistakes: [
      'Aiming at the player out of habit, which puts the ball into the defender who is marking him.',
      'Underhitting, so the defender gets there first.',
      'Passing into space nobody is running into.',
    ],
    example:
      'Your winger is marked, but the channel outside the full back is open. Point at the corner flag side of the defender and play it there: he runs on, the full back has to turn.',
    beginner:
      'Start with wide areas, where the space is obvious. Central passes into space are much harder to judge.',
    advanced:
      'EA reworked crossing in FC 27 so that crosses land in space rather than on a specific player. The same thinking now applies to passing: aim at the area, and let the runner attack it.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['passing', 'space', 'manual'],
  },
  {
    id: 'fc27-pass-build-from-keeper',
    game: 'fc27',
    section: 'passing',
    title: 'Building from the goalkeeper',
    aka: ['playing out from the back', 'goal kick build-up'],
    summary:
      'Starting the attack at your own keeper. Done properly it draws the opponent forward and leaves space behind them.',
    context: 'attacking',
    inputText: 'Cross from the keeper, then Cross or R1 + Cross through the defence',
    steps: [
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Keeper rolls to a centre back',
        detail: 'A short tap. The keeper only needs to find a man ten yards away.',
        holdMs: 1200,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Invite the press, then shield',
        detail: 'Let their striker come. Every yard he runs forward is a yard of space behind him.',
        holdMs: 1300,
      },
      {
        buttons: ['r1', 'cross'],
        press: 'hold',
        label: 'Drive it past the pressing player',
        detail: 'Into the full back or the holding midfielder, past the man who has just committed.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Move the ball on the beat before the presser arrives. The whole idea collapses if you wait until he is on top of you.',
    positioning:
      'Spread the centre backs wide and drop a midfielder between them. Without that third option, two centre backs get pressed into a mistake.',
    whenToUse: [
      'The opponent presses high and leaves space behind their midfield.',
      'You want to control the game and slow it down.',
      'Your defenders are comfortable on the ball.',
    ],
    mistakes: [
      'Playing out when the opponent has five players already in your half. Go long instead.',
      'Passing square across your own box. One interception there is a goal.',
      'Holding the ball at the keeper’s feet until the striker arrives.',
    ],
    example:
      'Goal kick, their striker presses your right centre back. One pass across to the left centre back, one driven ball into the midfielder who has dropped in, and their striker is now behind the ball with nothing to chase.',
    beginner:
      'If you are not confident, there is no shame in going long. Losing the ball on the edge of your own box is far worse.',
    advanced:
      'With AI auto tackling reduced in FC 27 Competitive, an opponent who presses you has to control a defender manually, which leaves the rest of their shape passive. Playing out is more rewarding this year than it has been.',
    combinesWith: ['fc27-pass-under-pressure', 'fc27-pass-driven'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['passing', 'build-up', 'goalkeeper'],
  },
  {
    id: 'fc27-pass-midfield-possession',
    game: 'fc27',
    section: 'passing',
    title: 'Midfield possession',
    aka: ['keeping the ball', 'controlling the game', 'possession football'],
    summary:
      'Holding the ball in midfield on purpose, to run the clock, tire the press and wait for a gap rather than force one.',
    context: 'attacking',
    inputText: 'Cross, with L2 to shield and L1 to move runners',
    steps: [
      {
        buttons: ['cross'],
        press: 'tap',
        label: 'Short pass, sideways or back',
        detail: 'Backwards is not negative. It is how you move the opponent.',
        holdMs: 1100,
      },
      {
        stick: { id: 'lstick', dirs: ['down-right'], frame: 'absolute' },
        label: 'Move after passing',
        detail: 'Receive, pass, move. A static possession game is just an interception waiting to happen.',
        holdMs: 1100,
      },
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Send a runner when the gap opens',
        detail: 'Patience is the point. Keep the ball until there is actually something to attack.',
        holdMs: 1200,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'There is no rush. Pass when the next option is clearly free, not on a timer in your head.',
    positioning:
      'Keep width and keep a man behind the ball. Both give you a safe pass when the forward one is not there.',
    whenToUse: [
      'Protecting a lead.',
      'Against an opponent who attacks relentlessly and gets stretched.',
      'When you have been forcing it and keep losing the ball.',
    ],
    mistakes: [
      'Confusing possession with progress. Twenty sideways passes that never threaten achieve nothing.',
      'Using sprint constantly in midfield, which takes you past your own support.',
      'Trying a through ball every time you reach the halfway line.',
    ],
    example:
      'Two one up with ten minutes left. Pass between the centre backs and holding midfielder, let them chase, and take the free pass forward only when it is genuinely on.',
    beginner:
      'Try to make five passes before going forward. It feels slow and it works.',
    advanced:
      'Possession is a defensive tool as much as an attacking one. The opponent cannot score while you have the ball, and a team chasing it gets pulled out of shape.',
    combinesWith: ['fc27-pass-triangle', 'fc27-pass-switch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['passing', 'possession', 'game management'],
  },
  {
    id: 'fc27-pass-against-press',
    game: 'fc27',
    section: 'passing',
    title: 'Passing against an aggressive press',
    aka: ['beating the press', 'playing through a press'],
    summary:
      'Against a constant presser the answer is not faster panic passing. It is one pass that goes past the pressing line, played early.',
    context: 'attacking',
    inputText: 'R1 + Cross or L1 + Triangle, played early',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Send a runner behind the press',
        detail: 'A press leaves space behind it. Somebody has to be running into that space.',
        holdMs: 1100,
      },
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim past the pressing line',
        detail: 'Not to the player in front of the press. Past them.',
        holdMs: 1100,
      },
      {
        buttons: ['l1', 'triangle'],
        press: 'hold',
        label: 'Lift it over, or drive it through',
        detail: 'Over the top if they are high, driven through if there is a ground lane.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Play it on the first or second touch. A press beats you by arriving, so the ball has to leave before it does.',
    positioning:
      'You need one player holding a high position. A team that drops everyone deep to escape a press has nowhere to pass to.',
    whenToUse: [
      'An opponent pressing with four or five players.',
      'Any time you feel rushed on the ball.',
      'When short passing keeps getting intercepted.',
    ],
    mistakes: [
      'Short passing into the press, which is passing into their plan.',
      'Dribbling to escape. Against numbers, the ball moves faster than a player.',
      'Hitting it long with nobody up there, which concedes possession cleanly.',
    ],
    example:
      'They press with three. One lofted through ball over the top to your striker and all three are behind the ball, out of the game, with your striker running at a back four.',
    beginner: 'Decide your out ball before you get the ball. That one habit beats most presses.',
    advanced:
      'A press is a gamble on winning the ball high. Beat it once and you are in a four against three. Keep a runner high purely to punish it.',
    combinesWith: ['fc27-pass-lobbed-through', 'fc27-pass-under-pressure'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['passing', 'press resistance', 'counterattack'],
  },
];

import type { Move } from '../../types';

/*
  Shooting and finishing.

  EA restated two shooting related changes for FC 27: the Finesse Shot
  PlayStyle now scales more consistently with the shooter's attributes, and
  the Low Driven PlayStyle lost its shot speed boost, so shot speed comes from
  core attributes and your input power. Everything else here is carried over
  and cross checked, so confirm the combinations in the game controls menu.
*/

export const SHOOTING: Move[] = [
  {
    id: 'fc27-shot-normal',
    game: 'fc27',
    section: 'shooting',
    title: 'Normal shot',
    aka: ['basic shot', 'standard finish'],
    summary:
      'Press Circle and let go. Everything else in this section is a variation on judging how long to hold it.',
    context: 'attacking',
    inputText: 'Circle',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim with the left stick',
        detail: 'The stick picks the corner. Hold the aim while the shot is struck, not just before it.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Press Circle, about a third of the bar',
        detail: 'Inside the box, a third is usually plenty. Full power is for distance, not accuracy.',
        holdMs: 1300,
      },
    ],
    difficulty: 'beginner',
    timing:
      'Shoot while the ball is settled in front of the shooting foot, not while it is still under the body.',
    positioning: 'Square the body to goal where you can. Shooting across your body loses most of the power.',
    whenToUse: [
      'Clear sight of goal inside the box.',
      'Any time a more complicated finish would take a touch you do not have.',
    ],
    mistakes: [
      'Holding the bar too long inside the box, which fires it over.',
      'Shooting off the wrong foot when one more touch would set up the good one.',
      'Letting go of the aim as you shoot, so the shot drifts centrally into the keeper.',
    ],
    example: 'Through on goal, keeper advancing. Short tap, side netting, done.',
    beginner: 'Learn the power bar before anything else. Most missed chances are power, not aim.',
    advanced: 'Aim slightly inside the post rather than at it. The margin costs almost nothing and misses far less.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'basics'],
  },
  {
    id: 'fc27-shot-finesse',
    game: 'fc27',
    section: 'shooting',
    title: 'Finesse shot',
    aka: ['curler', 'placed shot', 'curled finish'],
    summary:
      'A curled, placed shot with the inside of the foot. The most reliable finish in the game from the edge of the box at an angle.',
    context: 'attacking',
    inputText: 'R1 + Circle',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim at the far corner',
        detail: 'A finesse shot curls away from the keeper, so aim for the far post side.',
        holdMs: 1200,
      },
      {
        buttons: ['r1', 'circle'],
        press: 'hold',
        label: 'Hold R1 and press Circle',
        detail: 'Around half the power bar. Finesse shots come from placement, not force.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Strike it as the player opens his body, cutting in from the side rather than running straight.',
    positioning:
      'The classic spot is cutting in from the right wing onto a left foot, or the mirror on the left. Shooting from directly in front wastes the curl.',
    whenToUse: [
      'Cutting inside from a wide position.',
      'Edge of the box with the keeper near post.',
      'Any angle where a straight shot would need to beat the keeper for pace.',
    ],
    mistakes: [
      'Too much power, which flattens the curl and sends it wide.',
      'Finesse from straight on, where there is no angle for the ball to bend into.',
      'Using it on a player with poor shooting attributes and expecting the same result.',
    ],
    example:
      'Winger cuts in from the right onto his left foot at the edge of the box. R1 and Circle, half power, far corner.',
    beginner: 'This is the shot to learn after the normal one. It converts more than any other finish from range.',
    advanced:
      'EA narrowed the gap in FC 27 between base attributes, Finesse Shot and Finesse Shot plus, and made spin and off angle effectiveness scale more consistently with the shooter. A good finisher without the PlayStyle is closer to one with it than in FC 26.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    note:
      'The input is carried over from FC 26 and cross checked across specialist guides. The PlayStyle behaviour described above is from EA’s own FC 27 notes.',
    tags: ['shooting', 'finishing', 'curl'],
  },
  {
    id: 'fc27-shot-power',
    game: 'fc27',
    section: 'shooting',
    title: 'Power shot',
    aka: ['power strike', 'heavy shot'],
    summary:
      'A slow wind-up for a far harder strike. The camera pulls in, the player plants, and defenders get time to block, so it needs space.',
    context: 'attacking',
    inputText: 'L1 + R1 + Circle',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Set the aim before you start',
        detail: 'The wind-up is long, so decide the corner first.',
        holdMs: 1100,
      },
      {
        buttons: ['l1', 'r1', 'circle'],
        press: 'hold',
        label: 'Hold L1 and R1, then press Circle',
        detail: 'Hold the power bar high. The animation takes noticeably longer than a normal shot.',
        holdMs: 1700,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Only start it with real space. The wind-up is the cost: a defender within a couple of yards will block it every time.',
    positioning:
      'Edge of the box, central, with nobody in front. Also strong when you have broken clear and the defence is behind you.',
    whenToUse: [
      'Space on the edge of the box and no defender close.',
      'A keeper who keeps saving placed shots.',
      'Counterattacks where the defence is trailing.',
    ],
    mistakes: [
      'Starting it in a crowd. The block is almost automatic and often breaks up a good attack.',
      'Using it on a weak shooter, where the extra power does not arrive but the slow animation does.',
      'Aiming centrally. A hard shot straight at the keeper is still a save.',
    ],
    example:
      'Ball drops to your midfielder twenty yards out with the defence dropping off. No one within five yards: wind it up and hit the top corner.',
    beginner:
      'Leave this until you can judge space quickly. Used in traffic it is worse than a normal shot.',
    advanced:
      'The risk is the animation. Treat it as a shot you choose a second in advance, not one you reach for in the moment.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    note:
      'Carried over from FC 26 and cross checked across several specialist guides. EA’s FC 27 notes do not restate the power shot input, so confirm it in the controls menu.',
    tags: ['shooting', 'finishing', 'power'],
  },
  {
    id: 'fc27-shot-chip',
    game: 'fc27',
    section: 'shooting',
    title: 'Chip shot',
    aka: ['lob', 'dink', 'chipped finish'],
    summary:
      'Lifts the ball over an advancing keeper. One of the highest percentage finishes in the game, and one of the least used.',
    context: 'attacking',
    inputText: 'L1 + Circle',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Aim straight, or slightly to a corner',
        detail: 'The chip needs height, not placement. Do not over aim it.',
        holdMs: 1100,
      },
      {
        buttons: ['l1', 'circle'],
        press: 'hold',
        label: 'Hold L1 and press Circle, lightly',
        detail: 'Roughly a quarter to a third of the bar. This is the error everyone makes.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Chip as the keeper commits and comes off his line. Once he is set and standing tall, the chip is the wrong choice.',
    positioning:
      'Best from twelve to twenty yards with the keeper advancing. Too close and there is no room for the ball to come down.',
    whenToUse: [
      'Clean through with the keeper rushing out.',
      'A keeper who comes off his line early and often.',
      'Rounding is not on but there is space above him.',
    ],
    mistakes: [
      'Far too much power, which puts it on the roof of the stand. Use less than feels right.',
      'Chipping a keeper who has stayed on his line.',
      'Chipping from too close, where the ball has no time to drop.',
    ],
    example:
      'Through ball over the top, keeper sprints out to the edge of the box. Quarter power chip and it drops under the bar behind him.',
    beginner:
      'Practise this in the arena. Finding the right power takes about ten attempts and then you have it for good.',
    advanced:
      'The chip punishes the keeper behaviour that beats most other finishes. Having it available changes what the keeper can safely do.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'one on one'],
  },
  {
    id: 'fc27-shot-timed',
    game: 'fc27',
    section: 'shooting',
    title: 'Timed finishing',
    aka: ['timed finish', 'green timed shot', 'second press'],
    summary:
      'A second press of the shoot button just as the foot meets the ball. Timed well it adds accuracy and power. Timed badly it ruins the shot.',
    context: 'attacking',
    inputText: 'Circle, then Circle again as the ball is struck',
    steps: [
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Start the shot',
        detail: 'Set your power as normal.',
        holdMs: 1100,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Press Circle again at contact',
        detail: 'The second press must land as the boot strikes the ball, not when the animation starts.',
        holdMs: 1400,
      },
    ],
    difficulty: 'advanced',
    timing:
      'The window is small. Watch the striking foot rather than the ball, which is easier to read.',
    positioning: 'Any shooting position, but the gain matters most from range where accuracy is scarce.',
    whenToUse: [
      'Once you are reliably hitting the timing in practice.',
      'Long range efforts where the accuracy gain is worth most.',
    ],
    mistakes: [
      'Trying it in every shot before the timing is learned. A mistimed shot is worse than no attempt at timing.',
      'Pressing the second time too early, which is the common error.',
      'Using it under pressure when a simple shot would do.',
    ],
    example:
      'Edge of the box, ball laid back. Shoot, then a second press at contact: the shot arrives lower and harder than the same shot untimed.',
    beginner:
      'Ignore timed finishing entirely until the rest of your shooting is solid. It costs more than it gives while you are learning.',
    advanced:
      'Practise it in the arena rather than in matches. Twenty minutes there is worth more than a season of guessing.',
    verification: 'community',
    sources: ['fc27-controls-wiki'],
    note:
      'Timed finishing can be switched off in the game settings, and the exact window changes between editions. Confirm the behaviour in the practice arena before relying on it.',
    tags: ['shooting', 'finishing', 'timing'],
  },
  {
    id: 'fc27-shot-first-time',
    game: 'fc27',
    section: 'shooting',
    title: 'First time shot',
    aka: ['one touch finish', 'first time finish'],
    summary:
      'Shooting before the ball arrives, so there is no settling touch. The quickest way to beat a keeper who is still moving.',
    context: 'attacking',
    inputText: 'Circle, pressed while the ball is travelling',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Aim before the ball gets there',
        detail: 'All the decisions happen while the pass is in flight.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Press Circle early, with low power',
        detail: 'First time shots carry pace from the pass. A short tap is usually enough.',
        holdMs: 1300,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Press as the ball is around two thirds of the way to your player.',
    positioning: 'Arriving at the ball, not waiting for it. A first time shot works because the shooter is moving.',
    whenToUse: [
      'A cutback into the edge of the box.',
      'A keeper still shifting across after a cross.',
      'Any time a touch would let a defender block.',
    ],
    mistakes: [
      'Too much power, because the pass already supplies some.',
      'Trying it from a bad angle where a touch would have created a better one.',
      'Pressing too early so the shot never registers.',
    ],
    example:
      'Cutback from the byline to the penalty spot. First time, low power, into the corner the keeper has just left.',
    beginner: 'Low power is the whole trick. Most first time shots are missed over the bar.',
    advanced:
      'The cutback and first time finish is the highest percentage pattern in the game. Build attacks towards it deliberately.',
    combinesWith: ['fc27-attack-cutback'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'one touch'],
  },
  {
    id: 'fc27-shot-header',
    game: 'fc27',
    section: 'shooting',
    title: 'Header',
    aka: ['heading', 'headed finish'],
    summary:
      'Circle while the ball is in the air. FC 27 made clean headers rarer and more demanding, but more accurate when the contact is right.',
    context: 'attacking',
    inputText: 'Circle, while the ball is in the air',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Attack the ball',
        detail: 'Move towards it. A header from a standing start rarely beats a defender.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Press Circle as it arrives',
        detail: 'Aim down. A header into the ground is far harder to save than one at chest height.',
        holdMs: 1300,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Start the run before the cross is struck. Timing the run matters more than timing the press.',
    positioning:
      'Get in front of the defender rather than behind him. In FC 27 you have to move into position yourself at corners, because players no longer drift into the best spot automatically.',
    whenToUse: [
      'Crosses to a striker who is good in the air.',
      'Corners and set pieces.',
      'Second balls dropping in the box.',
    ],
    mistakes: [
      'Standing still and waiting for the ball.',
      'Heading upwards, straight at the keeper.',
      'Expecting the old automatic positioning at corners, which EA removed for FC 27.',
    ],
    example:
      'Driven cross to the near post. Your striker is moving across the defender, meets it first, and heads down into the near corner.',
    beginner: 'Movement first, button second. The header is usually won before the ball arrives.',
    advanced:
      'EA stated that clean headers from crosses and corners now need more precision and happen less often, but are more accurate when contact is clean. Quality of delivery matters more than volume of crosses.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['shooting', 'heading', 'crosses'],
  },
  {
    id: 'fc27-shot-volley',
    game: 'fc27',
    section: 'shooting',
    title: 'Volley',
    aka: ['half volley', 'volleyed finish'],
    summary:
      'Striking the ball out of the air before it bounces. Hard to time, and devastating when it lands.',
    context: 'attacking',
    inputText: 'Circle, as the ball drops',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Set the body and aim',
        detail: 'Get square to the dropping ball before pressing anything.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Press Circle at knee height',
        detail: 'Low power. A volley supplies its own pace from the falling ball.',
        holdMs: 1300,
      },
    ],
    difficulty: 'advanced',
    timing: 'Strike as the ball falls to around knee height. Earlier or later and the contact is poor.',
    positioning: 'Side on to the incoming ball, with the shooting foot free to swing.',
    whenToUse: [
      'A cross dropping into the box.',
      'A clearance falling to the edge of the area.',
      'Any ball in the air that a touch would waste.',
    ],
    mistakes: [
      'Full power, which almost always goes over.',
      'Volleying when a controlling touch was available and safer.',
      'Striking too early while the ball is still above waist height.',
    ],
    example:
      'Cross cleared only as far as the edge of the box. Your midfielder meets it on the drop and it stays low into the bottom corner.',
    beginner: 'Take the touch instead while you are learning. Volleys are the lowest percentage finish in the game.',
    advanced: 'Low power and a downward aim turns the volley from a highlight into a repeatable finish.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'air'],
  },
  {
    id: 'fc27-shot-near-post',
    game: 'fc27',
    section: 'shooting',
    title: 'Near post finish',
    aka: ['near post', 'front post finish'],
    summary:
      'Shooting into the corner closest to you, usually while the keeper expects the far post. Quick, short and often forgotten.',
    context: 'attacking',
    inputText: 'Circle, aimed at the near corner, low power',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Aim at the near corner',
        detail: 'Against the grain of where the keeper is drifting.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Short, low shot',
        detail: 'The distance is small, so the power should be too.',
        holdMs: 1300,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Shoot early, as you enter the box, before the keeper has closed the near post angle.',
    positioning: 'Coming in from a wide angle where the keeper has shifted across to cover the far side.',
    whenToUse: [
      'Running in from an angle with the keeper covering the far post.',
      'A keeper who consistently dives late.',
      'When the far post shot is covered by a recovering defender.',
    ],
    mistakes: [
      'Too much power, which hits the side netting from outside.',
      'Shooting late, by which time the angle is gone.',
      'Always going far post, which makes you readable.',
    ],
    example:
      'Winger beats the full back and enters the box at an angle. The keeper shifts to cover the far post; a short low shot goes in at the near one.',
    beginner: 'Mix near and far. A finisher who always goes far post gets saved.',
    advanced:
      'Near post finishing is strong whenever keepers favour the far side. Watch where the keeper sets his feet as you enter the box.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'angles'],
  },
  {
    id: 'fc27-shot-far-post',
    game: 'fc27',
    section: 'shooting',
    title: 'Far post finish',
    aka: ['far post', 'back post finish'],
    summary:
      'The corner furthest from the shooter. More goal to aim at and the keeper has further to travel, but the ball does too.',
    context: 'attacking',
    inputText: 'Circle, aimed across goal',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Aim across the keeper',
        detail: 'Point at the far corner and hold that aim through the strike.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'A little more power than near post',
        detail: 'The ball has further to go, so around a third to a half of the bar.',
        holdMs: 1300,
      },
    ],
    difficulty: 'beginner',
    timing: 'Shoot as you square up, with the body opening towards the far side.',
    positioning: 'Central or slightly angled, with the keeper close to the near post.',
    whenToUse: [
      'The keeper has come out and narrowed the near side.',
      'Cutting in from a wing with the whole goal in front of you.',
      'Most one on ones, where it is the percentage finish.',
    ],
    mistakes: [
      'Not enough power, so the keeper reaches it as it rolls across.',
      'Aiming so wide that it misses the target entirely.',
      'Going far post when a defender is covering that side.',
    ],
    example:
      'One on one, keeper advancing and slightly near post. Side foot it across him into the far corner.',
    beginner: 'This is the default finish. Learn it, then learn the near post as the variation.',
    advanced: 'Pair it with the finesse shot, which curls towards the far post naturally from an angle.',
    combinesWith: ['fc27-shot-finesse'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'angles'],
  },
  {
    id: 'fc27-shot-one-on-one',
    game: 'fc27',
    section: 'shooting',
    title: 'One on one finishing',
    aka: ['through on goal', 'clean through', '1v1'],
    summary:
      'Alone with the keeper. Three answers: side foot far post, chip over him, or take him out of the game with a touch.',
    context: 'attacking',
    inputText: 'Circle for the side foot, L1 + Circle to chip',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Slow down as you enter the box',
        detail: 'Sprinting at the keeper takes away every option but a rushed shot.',
        holdMs: 1300,
      },
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Read what the keeper does',
        detail: 'Coming out means chip. Staying on his line means side foot past him.',
        holdMs: 1300,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Finish with low power',
        detail: 'A quarter to a third of the bar. Power is what sends one on ones over the bar.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Decide before you reach the box. Choosing while standing over the ball is how the chance is wasted.',
    positioning:
      'Angle yourself so the far corner is open. Running straight at the keeper gives you the least goal to aim at.',
    whenToUse: ['Any time you are clean through on goal.'],
    mistakes: [
      'Sprinting all the way in, which removes the chip and the touch around him.',
      'Full power, which is the most common one on one miss.',
      'Hesitating until a defender recovers.',
    ],
    example:
      'Through ball sends you clear. Ease off the sprint, see the keeper commit, and chip it over him at quarter power.',
    beginner:
      'Pick one answer and practise it until it is automatic. The side foot into the far corner is the one to start with.',
    advanced:
      'Vary it. A keeper, and an opponent, who knows your one on one habit will set up to beat it.',
    combinesWith: ['fc27-shot-chip', 'fc27-shot-far-post'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'finishing', 'one on one'],
  },
  {
    id: 'fc27-shot-outside-box',
    game: 'fc27',
    section: 'shooting',
    title: 'Shooting from outside the box',
    aka: ['long shot', 'long range', 'from distance'],
    summary:
      'Worth taking only when the shooter, the space and the angle are all right. Otherwise it is a cheap way to give the ball back.',
    context: 'attacking',
    inputText: 'R1 + Circle for a finesse, or L1 + R1 + Circle for power',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up'], frame: 'absolute' },
        label: 'Square up, centrally',
        detail: 'Long shots from wide angles rarely trouble anyone.',
        holdMs: 1200,
      },
      {
        buttons: ['r1', 'circle'],
        press: 'hold',
        label: 'Finesse, around three quarters power',
        detail: 'From distance a finesse needs more power than inside the box.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Strike as soon as the ball is set. Waiting invites a block.',
    positioning: 'Central, twenty to twenty five yards, with no defender within a couple of yards.',
    whenToUse: [
      'A deep block that will not let you in, so you make them come out.',
      'A good long shooter with space in front of him.',
      'A keeper who has been poor from distance.',
    ],
    mistakes: [
      'Shooting from distance every time possession stalls. It is the most common way to waste a good build-up.',
      'Shooting through a crowd of defenders.',
      'Using a poor shooter because he happens to have the ball.',
    ],
    example:
      'They sit deep with ten behind the ball. Your midfielder has five yards of space at the top of the D: a finesse into the far corner, or at worst a corner and a defence that now has to step out.',
    beginner:
      'Keep long shots rare. One good one every few games beats five a game.',
    advanced:
      'The threat matters more than the goal. Score one from distance and the deep block has to come out, which opens the space you actually want.',
    combinesWith: ['fc27-shot-finesse', 'fc27-shot-power'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'long range', 'deep block'],
  },
  {
    id: 'fc27-shot-under-pressure',
    game: 'fc27',
    section: 'shooting',
    title: 'Finishing under pressure',
    aka: ['shooting with a defender close', 'rushed finish'],
    summary:
      'A defender arriving changes the right answer. Shoot earlier, lower and with less power, or do not shoot at all.',
    context: 'attacking',
    inputText: 'Circle, early and low, or a pass instead',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-right'], frame: 'absolute' },
        label: 'Open the body away from the defender',
        detail: 'Shoot across him rather than into him.',
        holdMs: 1200,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Early, low, short tap',
        detail: 'A low shot goes under a sliding block. A high one hits it.',
        holdMs: 1300,
      },
    ],
    difficulty: 'advanced',
    timing: 'Shoot half a beat earlier than feels comfortable. The block arrives on the beat you were waiting for.',
    positioning: 'Turn so the defender is behind the shooting foot, not in front of it.',
    whenToUse: [
      'A chance in a crowded box.',
      'A defender sliding in as the ball arrives.',
      'Any time waiting for a better position means losing the chance.',
    ],
    mistakes: [
      'Taking another touch, which lets the block arrive.',
      'Shooting into the defender’s legs instead of around him.',
      'Shooting at all when a square pass puts a teammate in clear.',
    ],
    example:
      'Ball drops in a crowded six yard box with a defender closing. Low, early, under the slide, into the corner.',
    beginner: 'Low shots are the rule here. Anything lifted gets blocked.',
    advanced:
      'With AI auto tackling reduced in FC 27 Competitive, the defender nearest you may not lunge unless your opponent is controlling him. Watch whether the pressure is real or just a nearby body.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    tags: ['shooting', 'finishing', 'pressure'],
  },
  {
    id: 'fc27-shot-fake',
    game: 'fc27',
    section: 'shooting',
    title: 'Fake shot',
    aka: ['shot fake', 'fake shot and move'],
    summary:
      'Starts a shot and turns it into a touch. Buys a yard against a defender who commits to the block.',
    context: 'attacking',
    inputText: 'Circle, then Cross with a direction',
    steps: [
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Start the shot',
        detail: 'The defender reacts to the wind-up.',
        holdMs: 1000,
      },
      {
        buttons: ['cross'],
        press: 'tap',
        stick: { id: 'lstick', dirs: ['left'], frame: 'facing' },
        label: 'Cancel with Cross and a direction',
        detail: 'The direction you hold is where the player takes the ball.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Cancel immediately. A slow fake is just a shot that never happened.',
    positioning: 'Most useful at the edge of the box with a defender stepping out to block.',
    whenToUse: [
      'A defender rushing to block a shot.',
      'Creating a yard to shoot on your stronger foot.',
      'Escaping a closing defender in the final third.',
    ],
    mistakes: [
      'Faking with nobody committing, which wastes a touch.',
      'Holding no direction, so the player stops dead.',
      'Using it so often it stops working.',
    ],
    example:
      'Defender slides in to block. Fake shot, cut inside onto the other foot, and the shot is now clear.',
    beginner: 'This is the most useful "skill move" in the game and needs no skill stars.',
    advanced: 'Fake shot into a finesse on the opposite foot is one of the strongest patterns at the edge of the box.',
    combinesWith: ['fc27-shot-finesse'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['shooting', 'skill', 'deception'],
  },
  {
    id: 'fc27-shot-trivela',
    game: 'fc27', section: 'shooting', title: 'Trivela, the outside of the boot',
    aka: ['flair shot', 'outside foot', 'trivela'],
    summary:
      'A shot struck with the outside of the foot, which curls the opposite way to a finesse shot. FC 27 calls it a Flair Shot.',
    context: 'attacking',
    inputText: 'Hold L2 + Circle',
    steps: [
      { buttons: ['l2'], press: 'hold', label: 'Hold L2', detail: 'This turns the shot into a flair shot.', holdMs: 1300 },
      { buttons: ['l2', 'circle'], press: 'tap', label: 'Hold L2 and press Circle', detail: 'Low to medium power. It is a placed shot.', holdMs: 1600 },
    ],
    difficulty: 'advanced',
    timing: 'When the ball is on the wrong side of your body for a normal shot.',
    positioning: 'Cutting the other way to a finesse shot: right footer drifting right, left footer drifting left.',
    whenToUse: [
      'When a finesse shot would curl away from goal rather than towards it.',
      'Round a defender who has the normal shooting angle blocked.',
    ],
    mistakes: [
      'Treating it as a better finesse shot. It curls the other way, so it is for the other situation.',
      'Too much power, which straightens it out.',
    ],
    example: 'A right footer coming in from the right. A finesse shot curls away from the far post, a trivela bends into it.',
    verification: 'community', sources: ['fc27-trivela-futfc', 'fc27-controls-fifplay'],
    tags: ['fc27', 'shooting', 'advanced'],
  },
  {
    id: 'fc27-shot-bicycle',
    game: 'fc27', section: 'shooting', title: 'Bicycle kicks and acrobatic finishes',
    aka: ['overhead kick', 'scissor kick', 'bicycle'],
    summary:
      'The spectacular finish from a ball dropping behind you. Whether FC 27 has a dedicated input for it is disputed.',
    context: 'attacking',
    inputText: 'Disputed. Try L2 + Circle with the ball dropping behind you',
    steps: [
      { stick: { id: 'lstick', dirs: ['down'], press: 'hold', frame: 'facing' }, label: 'Be facing away from goal', detail: 'The ball has to be dropping behind or across you.', holdMs: 1500 },
      { buttons: ['l2', 'circle'], press: 'tap', label: 'L2 and Circle as it drops', detail: 'Some guides give this input, others say there is no dedicated button.', holdMs: 1600 },
    ],
    difficulty: 'advanced',
    timing: 'As the ball falls to chest height or below, not while it is still high.',
    positioning: 'Back to goal, inside the six yard area, with the ball coming over your shoulder.',
    whenToUse: ['A cross that clears the first defender and drops behind you.'],
    mistakes: ['Trying to force it. If the body position is wrong the player will not attempt it.'],
    example: 'A deep cross loops over you at the back post with your back to goal. That is the only time this is on.',
    verification: 'unverified', sources: ['fc27-bicycle-dotesports', 'fc27-controls-fifplay'],
    note:
      'Genuinely disputed. One specialist guide gives hold L2 and press Circle, while a FIFPlay based guide says FC 27 has no dedicated bicycle kick button and the animation is chosen by the game from your body position. Both cannot be right, so this is marked unverified rather than guessed at.',
    tags: ['fc27', 'shooting', 'advanced'],
  },
];

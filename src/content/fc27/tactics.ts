import type { Difficulty, Verification } from '../../types';

/*
  Tactical concepts and formations.

  These are gameplay principles rather than button inputs, so they are not
  Moves. Where a setting's name or availability depends on the game mode, that
  is said in the entry rather than assumed.
*/

export type TacticTopic = {
  id: string;
  title: string;
  aka?: string[];
  summary: string;
  /** What the setting or idea actually changes on the pitch. */
  whatItDoes: string;
  /** How to choose a value. */
  howToChoose: string[];
  /** When a higher or more aggressive setting suits. */
  goHigher: string;
  /** When a lower or more conservative setting suits. */
  goLower: string;
  mistakes: string[];
  difficulty: Difficulty;
  verification: Verification;
  note?: string;
};

export const TACTIC_TOPICS: TacticTopic[] = [
  {
    id: 'build-up',
    title: 'Build-up style',
    aka: ['build up', 'how you start attacks'],
    summary: 'How your team moves the ball from defence into attack.',
    whatItDoes:
      'Decides whether your defenders and midfielders pass short and advance together, or release the ball forward quickly as soon as an option appears.',
    howToChoose: [
      'Short build-up suits a team of good passers and an opponent who does not press.',
      'Direct build-up suits a fast striker and an opponent who pushes high.',
      'Balanced is the right answer far more often than people think.',
    ],
    goHigher: 'You want possession, your players are technical, and the opponent sits deep.',
    goLower: 'The opponent presses hard, or your defenders are poor on the ball.',
    mistakes: [
      'Playing short build-up with poor passers against a heavy press.',
      'Playing direct with no striker who can hold or run onto the ball.',
      'Changing build-up style every few minutes rather than giving it time.',
    ],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: 'chance-creation',
    title: 'Chance creation',
    aka: ['how you create chances', 'attacking style'],
    summary: 'How your attackers move once the ball is in the final third.',
    whatItDoes:
      'Decides whether forwards hold their positions and wait for a pass, make direct runs in behind, or move into the channels and combine.',
    howToChoose: [
      'Direct runs suit pace against a high line.',
      'Possession style suits breaking down a deep block, where runs have nowhere to go.',
      'Match it to the space the opponent actually leaves.',
    ],
    goHigher: 'The opponent holds a high line and you have pace to run in behind.',
    goLower: 'The opponent sits deep, so runs in behind achieve nothing and you need patience.',
    mistakes: [
      'Using direct runs against a deep block, where there is no space behind.',
      'Using a slow possession style against a team that presses you off the ball.',
    ],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: 'defensive-depth',
    title: 'Defensive depth',
    aka: ['defensive line', 'how high you defend', 'line height'],
    summary: 'How far up the pitch your defensive line sits.',
    whatItDoes:
      'A higher line squeezes the opponent into a smaller area and wins the ball further from your goal. A deeper line gives up territory and protects the space behind.',
    howToChoose: [
      'Look at the pace of their striker first. That one factor decides it more than anything else.',
      'A high line only works if you also press, or they will simply pass into the space.',
      'If you have been beaten over the top once, drop it immediately.',
    ],
    goHigher: 'Your centre backs are quick, the opponent has no pace up front, and you are pressing.',
    goLower: 'They have a fast striker, you are protecting a lead, or you keep getting played through.',
    mistakes: [
      'Holding a high line against pace, which is the most punished setting in the game.',
      'Pushing the line high while not pressing, which just leaves a bigger gap.',
      'Never changing it, whatever the opponent does.',
    ],
    difficulty: 'intermediate',
    verification: 'official',
    note:
      'EA stated for FC 27 that through passes follow the opponent’s aim exactly rather than steering into open lanes, so the space your line leaves is now attacked more precisely.',
  },
  {
    id: 'defensive-width',
    title: 'Defensive width',
    aka: ['how narrow you defend', 'width'],
    summary: 'How far apart your defenders and midfielders sit across the pitch.',
    whatItDoes:
      'Narrow protects the middle and concedes the wings. Wide covers the flanks but opens gaps centrally.',
    howToChoose: [
      'Narrow is usually right, because the middle is where goals come from.',
      'Go wider only if their wingers are genuinely beating you repeatedly.',
      'A cross is a far better outcome to concede than a shot from the edge of the D.',
    ],
    goHigher: 'They have two strong wingers and you keep conceding from wide areas.',
    goLower: 'They play through the middle, or you want to force them wide.',
    mistakes: [
      'Defending wide and leaving the centre open.',
      'Confusing defensive width with attacking width. They are separate.',
    ],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: 'pressing',
    title: 'Pressing',
    aka: ['press', 'aggression', 'how hard you press'],
    summary: 'How aggressively your team closes down the player on the ball.',
    whatItDoes:
      'A high press sends players at the ball carrier early and high up the pitch. A low setting holds shape and waits.',
    howToChoose: [
      'Press in bursts, not permanently. Stamina and shape both pay for it.',
      'Press when you need a goal, drop when you are protecting one.',
      'Against a team that plays out well, pressing hands them the space behind.',
    ],
    goHigher: 'You need a goal, the opponent is poor at playing out, or there is little time left.',
    goLower: 'You are leading, your team is tired, or they keep playing through your press.',
    mistakes: [
      'Pressing for ninety minutes and having nothing left at the end.',
      'Pressing with one player while the rest hold shape, which is a hole rather than a press.',
    ],
    difficulty: 'advanced',
    verification: 'official',
    note:
      'EA reduced AI auto tackling in Competitive for FC 27 and said effective pressing now requires switching to the pressing player and defending manually. A press left on autopilot wins the ball far less often than it used to.',
  },
  {
    id: 'possession',
    title: 'Possession football',
    aka: ['keeping the ball', 'patient build-up'],
    summary: 'Controlling the game by keeping the ball rather than by attacking quickly.',
    whatItDoes:
      'Short passing, players holding their positions, and attacks built in stages rather than in one move.',
    howToChoose: [
      'Needs technical midfielders and a shape with triangles in it.',
      'Needs patience. The chance comes after the twelfth pass, not the third.',
      'Works best against a team that chases, because they get pulled out of shape.',
    ],
    goHigher: 'You are leading, or the opponent presses and leaves space behind.',
    goLower: 'You need a goal quickly, or your players are not comfortable in possession.',
    mistakes: [
      'Confusing possession with progress. Sideways passing that never threatens is not control.',
      'Playing possession football with a squad built for counterattacking.',
    ],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: 'counterattack',
    title: 'Counterattacking football',
    aka: ['counter', 'hitting them on the break'],
    summary: 'Sitting back, inviting them forward, and attacking the space they leave.',
    whatItDoes:
      'A deeper line and a lower press, with quick forward passing the moment possession is won.',
    howToChoose: [
      'Needs pace up front and at least one player who can pass forward accurately.',
      'Needs discipline. The whole plan fails if you chase the ball in their half.',
      'Keep one striker high at all times so the counter has a target.',
    ],
    goHigher: 'They attack with everybody and leave space behind their defence.',
    goLower: 'They sit deep too, in which case there is nothing to counter into.',
    mistakes: [
      'Countering with nobody forward, so the first pass has no target.',
      'Passing sideways first, which ends the counter before it starts.',
    ],
    difficulty: 'intermediate',
    verification: 'official',
    note:
      'With AI auto tackling reduced in FC 27 Competitive, recovering defenders are less likely to win the ball back on their own, which makes counterattacks more rewarding this year.',
  },
  {
    id: 'high-line',
    title: 'High defensive line',
    aka: ['pushing up', 'squeezing'],
    summary: 'Pushing the back four up to compress the pitch and win the ball high.',
    whatItDoes:
      'Shrinks the space the opponent can play in, wins the ball closer to their goal, and leaves a large area behind your defence.',
    howToChoose: [
      'Only with quick centre backs.',
      'Only alongside a genuine press. A high line without pressure is a gift.',
      'Watch their striker’s pace before you choose.',
    ],
    goHigher: 'They are slow up front and poor at playing out.',
    goLower: 'The moment a ball over the top beats you.',
    mistakes: [
      'A high line against a fast striker, which loses games on its own.',
      'Keeping it after being beaten twice.',
    ],
    difficulty: 'advanced',
    verification: 'carried-over',
  },
  {
    id: 'low-block',
    title: 'Low block',
    aka: ['parking the bus', 'deep block', 'sitting deep'],
    summary: 'Everybody behind the ball in a compact shape, conceding territory and protecting the goal.',
    whatItDoes:
      'Removes the space behind your defence entirely, and forces the opponent to break down a wall of players.',
    howToChoose: [
      'Use it to protect a lead, or against a much stronger opponent.',
      'Keep one striker high so you have an out ball and are not under permanent siege.',
      'Stay compact. A low block with gaps between the lines is just a deep bad defence.',
    ],
    goHigher: 'Never, in the sense that a low block is already the conservative setting.',
    goLower: 'You are chasing the game and have to come out.',
    mistakes: [
      'Dropping so deep that every clearance comes straight back.',
      'Leaving nobody forward, so you can never relieve the pressure.',
      'Pressing out of a low block, which opens exactly the gaps it exists to close.',
    ],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: 'player-instructions',
    title: 'Player instructions',
    aka: ['individual instructions', 'roles'],
    summary: 'Per player settings that change what one individual does, independently of the team shape.',
    whatItDoes:
      'Tells a single player to stay back, get forward, cut inside, stay wide, or how far to press, which can reshape an attack without changing formation.',
    howToChoose: [
      'Change one at a time, so you can tell what the change did.',
      'The most useful ones are usually telling full backs to stay back and telling one midfielder to stay central.',
      'Instructions that fight the formation rarely help.',
    ],
    goHigher: 'You want a specific player more involved in attack.',
    goLower: 'You keep conceding counterattacks down one side.',
    mistakes: [
      'Changing six instructions at once and having no idea which one worked.',
      'Telling both full backs to get forward and then conceding every counter.',
    ],
    difficulty: 'advanced',
    verification: 'carried-over',
    note:
      'Not every instruction is available in every game mode or for every position. Check what the game actually offers for that player rather than assuming.',
  },
  {
    id: 'reading-opponent',
    title: 'Reading the opponent',
    aka: ['adapting', 'in-match changes', 'countering their tactics'],
    summary:
      'The most valuable tactical skill is not choosing a setup, it is noticing what is happening and changing it.',
    whatItDoes:
      'Turns a fixed plan into a response. Most matches are decided by whoever adapts first.',
    howToChoose: [
      'Ask one question: where are they hurting me? Fix that first.',
      'Conceding over the top means drop the line. Conceding from crosses means go narrower or defend the box better.',
      'If you cannot create anything, add width before you add attackers.',
    ],
    goHigher: 'They are sitting deep and you need to commit more players forward.',
    goLower: 'They are breaking on you repeatedly and you need to secure midfield.',
    mistakes: [
      'Playing the same setup for ninety minutes regardless of what is happening.',
      'Changing everything at once after conceding.',
      'Going fully attacking the moment you go a goal behind, in the twentieth minute.',
    ],
    difficulty: 'advanced',
    verification: 'carried-over',
  },
];

/* ------------------------------------------------------------- formations */

export type FormationRole = { position: string; job: string };

export type Formation = {
  id: string;
  name: string;
  aka?: string[];
  summary: string;
  shape: string;
  /** Rough positions on a 100 x 100 pitch, for the diagram. 0,0 is the own goal corner. */
  spots: { x: number; y: number; label: string }[];
  roles: FormationRole[];
  strengths: string[];
  weaknesses: string[];
  attacking: string;
  defending: string;
  instructions: string[];
  suits: string[];
  difficulty: Difficulty;
  verification: Verification;
};

export const FORMATIONS: Formation[] = [
  {
    id: '4-2-3-1',
    name: '4-2-3-1',
    aka: ['four two three one'],
    summary:
      'Two holding midfielders behind a band of three, with a lone striker. The most balanced shape in the game and the safest default.',
    shape: 'Back four, double pivot, three attacking midfielders, one striker.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 16, y: 24, label: 'LB' }, { x: 38, y: 20, label: 'CB' }, { x: 62, y: 20, label: 'CB' }, { x: 84, y: 24, label: 'RB' },
      { x: 36, y: 42, label: 'CDM' }, { x: 64, y: 42, label: 'CDM' },
      { x: 16, y: 64, label: 'LM' }, { x: 50, y: 62, label: 'CAM' }, { x: 84, y: 64, label: 'RM' },
      { x: 50, y: 84, label: 'ST' },
    ],
    roles: [
      { position: 'Two holding midfielders', job: 'One shields the back four, the other steps forward. They never both go.' },
      { position: 'Attacking midfielder', job: 'Occupies the space between their midfield and defence. Your main creator.' },
      { position: 'Wide midfielders', job: 'Hold width in attack, track the full back in defence.' },
      { position: 'Striker', job: 'Runs the channels and holds the ball up. Needs to work alone.' },
      { position: 'Full backs', job: 'Provide the overlap, but only one at a time.' },
    ],
    strengths: [
      'Excellent defensive cover with two holding midfielders.',
      'Natural triangles everywhere, which makes possession easy.',
      'The attacking midfielder sits in the hardest area to defend.',
    ],
    weaknesses: [
      'The lone striker can get isolated against a deep block.',
      'Relies heavily on the attacking midfielder being good.',
      'Can become passive if the wide players do not get forward.',
    ],
    attacking:
      'Work the ball into the attacking midfielder between the lines, then use the wide players to get to the byline and cut it back.',
    defending:
      'Keep both holding midfielders in front of the back four. Let the wide midfielders drop in to make a flat six when under pressure.',
    instructions: [
      'One holding midfielder on stay back while attacking.',
      'Full backs on stay back if you are conceding counterattacks.',
      'Wide midfielders to stay wide, so the pitch stays stretched.',
    ],
    suits: ['Balanced play', 'Players learning the game', 'Protecting a lead'],
    difficulty: 'beginner',
    verification: 'carried-over',
  },
  {
    id: '4-3-3',
    name: '4-3-3',
    aka: ['four three three'],
    summary:
      'Three central midfielders and a front three. Strong in possession and direct in attack, with real width from the wingers.',
    shape: 'Back four, midfield three, front three.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 16, y: 24, label: 'LB' }, { x: 38, y: 20, label: 'CB' }, { x: 62, y: 20, label: 'CB' }, { x: 84, y: 24, label: 'RB' },
      { x: 50, y: 40, label: 'CDM' }, { x: 28, y: 52, label: 'CM' }, { x: 72, y: 52, label: 'CM' },
      { x: 16, y: 76, label: 'LW' }, { x: 50, y: 84, label: 'ST' }, { x: 84, y: 76, label: 'RW' },
    ],
    roles: [
      { position: 'Holding midfielder', job: 'Sits in front of the defence and never leaves. The whole shape depends on him.' },
      { position: 'Two central midfielders', job: 'Box to box. One supports the attack while the other covers.' },
      { position: 'Wingers', job: 'Hold the touchline, go one on one, and get to the byline.' },
      { position: 'Striker', job: 'Runs in behind and occupies both centre backs.' },
    ],
    strengths: [
      'Three in midfield wins the middle of the pitch.',
      'Natural width from the wingers stretches a defence.',
      'Very strong in possession against a pressing side.',
    ],
    weaknesses: [
      'Full backs can be exposed if the wingers do not track back.',
      'Can be overrun if the holding midfielder pushes forward.',
      'Demanding on stamina in wide areas.',
    ],
    attacking:
      'Use the wingers to pin their full backs, then play through the middle or get to the byline and cut it back.',
    defending:
      'Wingers tuck in to make a midfield five. The holding midfielder stays in front of the centre backs at all times.',
    instructions: [
      'Holding midfielder on stay back while attacking.',
      'Wingers to stay wide.',
      'One central midfielder set to get forward, the other to stay back.',
    ],
    suits: ['Possession play', 'Teams with good wingers', 'Attacking football'],
    difficulty: 'intermediate',
    verification: 'carried-over',
  },
  {
    id: '4-4-2',
    name: '4-4-2',
    aka: ['four four two'],
    summary:
      'Two banks of four and two strikers. Simple, solid defensively, and dangerous on the counter.',
    shape: 'Back four, flat midfield four, two strikers.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 16, y: 24, label: 'LB' }, { x: 38, y: 20, label: 'CB' }, { x: 62, y: 20, label: 'CB' }, { x: 84, y: 24, label: 'RB' },
      { x: 16, y: 52, label: 'LM' }, { x: 38, y: 48, label: 'CM' }, { x: 62, y: 48, label: 'CM' }, { x: 84, y: 52, label: 'RM' },
      { x: 38, y: 80, label: 'ST' }, { x: 62, y: 80, label: 'ST' },
    ],
    roles: [
      { position: 'Two strikers', job: 'One runs in behind, the other drops to link. They should not do the same job.' },
      { position: 'Central midfielders', job: 'One sits, one goes. Two players covering a wide area, so discipline matters.' },
      { position: 'Wide midfielders', job: 'Defend first, support the strikers second.' },
    ],
    strengths: [
      'Two banks of four are hard to play through.',
      'Two strikers give you an out ball and a counterattacking threat.',
      'Simple to understand and hard to disorganise.',
    ],
    weaknesses: [
      'Only two central midfielders, so a three can outnumber you.',
      'Little creativity between the lines.',
      'Can be stretched if both wide midfielders push on.',
    ],
    attacking:
      'Get it wide early and cross, or play direct into the strikers and support quickly. This shape is not built for patient build-up.',
    defending:
      'Keep the two banks compact and narrow. Force them wide and defend the box.',
    instructions: [
      'One striker on stay central, the other to get in behind.',
      'Wide midfielders to stay wide and come back on defence.',
      'Full backs on stay back.',
    ],
    suits: ['Counterattacking', 'Defensive solidity', 'Players who like a simple shape'],
    difficulty: 'beginner',
    verification: 'carried-over',
  },
  {
    id: '4-2-2-2',
    name: '4-2-2-2',
    aka: ['four two two two', 'the magic box'],
    summary:
      'Two holders, two narrow attacking midfielders, two strikers. Very direct and very dangerous centrally.',
    shape: 'Back four, double pivot, two narrow attacking midfielders, two strikers.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 16, y: 24, label: 'LB' }, { x: 38, y: 20, label: 'CB' }, { x: 62, y: 20, label: 'CB' }, { x: 84, y: 24, label: 'RB' },
      { x: 36, y: 42, label: 'CDM' }, { x: 64, y: 42, label: 'CDM' },
      { x: 30, y: 64, label: 'CAM' }, { x: 70, y: 64, label: 'CAM' },
      { x: 38, y: 84, label: 'ST' }, { x: 62, y: 84, label: 'ST' },
    ],
    roles: [
      { position: 'Double pivot', job: 'Hold the whole midfield, because there is nobody else behind the attacking players.' },
      { position: 'Narrow attacking midfielders', job: 'Operate in the half spaces between full back and centre back.' },
      { position: 'Two strikers', job: 'Run in behind constantly and stretch the defence.' },
      { position: 'Full backs', job: 'The only width you have. They must get forward.' },
    ],
    strengths: [
      'Overwhelms the middle of the pitch with four attacking players.',
      'Extremely quick in transition.',
      'The half space runs are hard to pick up.',
    ],
    weaknesses: [
      'No natural width, so the full backs must provide all of it.',
      'If the full backs push on, the back line is exposed.',
      'Struggles against a deep block, because there is no width to stretch it.',
    ],
    attacking:
      'Fast vertical passing into the attacking midfielders, then straight into the strikers running in behind. Do not slow it down.',
    defending:
      'The two holders have to cover the whole midfield. Drop the attacking midfielders in when under pressure.',
    instructions: [
      'Both holding midfielders on stay back.',
      'At least one full back on stay back.',
      'Strikers set to get in behind.',
    ],
    suits: ['Fast direct attacking', 'Counterattacking', 'Experienced players'],
    difficulty: 'advanced',
    verification: 'carried-over',
  },
  {
    id: '4-3-2-1',
    name: '4-3-2-1',
    aka: ['four three two one', 'the christmas tree'],
    summary:
      'Three central midfielders, two narrow forwards behind a lone striker. Very compact, very central, and no width at all.',
    shape: 'Back four, midfield three, two attacking forwards, one striker.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 16, y: 24, label: 'LB' }, { x: 38, y: 20, label: 'CB' }, { x: 62, y: 20, label: 'CB' }, { x: 84, y: 24, label: 'RB' },
      { x: 50, y: 40, label: 'CM' }, { x: 28, y: 48, label: 'CM' }, { x: 72, y: 48, label: 'CM' },
      { x: 36, y: 68, label: 'CF' }, { x: 64, y: 68, label: 'CF' },
      { x: 50, y: 86, label: 'ST' },
    ],
    roles: [
      { position: 'Midfield three', job: 'Control the centre and screen the back four.' },
      { position: 'Two forwards', job: 'Play between the lines in the half spaces, close to the striker.' },
      { position: 'Full backs', job: 'The only source of width. Without them the attack is a narrow column.' },
    ],
    strengths: [
      'Extremely compact centrally, hard to play through.',
      'Numbers in midfield win possession battles.',
      'Creates overloads around the striker.',
    ],
    weaknesses: [
      'Almost no natural width.',
      'Full backs get isolated against good wingers.',
      'Struggles badly against a deep block without width.',
    ],
    attacking:
      'Short combinations through the middle, with the full backs supplying width and crosses. Works best at pace.',
    defending:
      'Stay narrow and force them wide. Accept crosses and defend the box.',
    instructions: [
      'Both full backs set to get forward, or you will have no width at all.',
      'One central midfielder on stay back.',
      'Forwards to stay central.',
    ],
    suits: ['Central overloads', 'Possession through the middle', 'Experienced players'],
    difficulty: 'advanced',
    verification: 'carried-over',
  },
  {
    id: '3-5-2',
    name: '3-5-2',
    aka: ['three five two'],
    summary:
      'Three centre backs, wing backs providing all the width, and two strikers. Strong centrally, demanding on the wing backs.',
    shape: 'Back three, two wing backs, three central midfielders, two strikers.',
    spots: [
      { x: 50, y: 6, label: 'GK' },
      { x: 30, y: 20, label: 'CB' }, { x: 50, y: 18, label: 'CB' }, { x: 70, y: 20, label: 'CB' },
      { x: 12, y: 50, label: 'LWB' }, { x: 36, y: 46, label: 'CM' }, { x: 50, y: 42, label: 'CDM' }, { x: 64, y: 46, label: 'CM' }, { x: 88, y: 50, label: 'RWB' },
      { x: 38, y: 80, label: 'ST' }, { x: 62, y: 80, label: 'ST' },
    ],
    roles: [
      { position: 'Three centre backs', job: 'The outside two can step out; the middle one never does.' },
      { position: 'Wing backs', job: 'The entire width of the team, in attack and defence. The most demanding role in the shape.' },
      { position: 'Midfield three', job: 'Control the centre and protect the back three.' },
      { position: 'Two strikers', job: 'Occupy the centre backs and run in behind.' },
    ],
    strengths: [
      'Three centre backs cover the middle extremely well.',
      'Numbers in central midfield.',
      'Wing backs create overloads in wide areas when they get forward.',
    ],
    weaknesses: [
      'If the wing backs are caught forward, the back three is exposed in wide areas.',
      'Needs genuinely fit, quick wing backs.',
      'Can be pulled apart by quick switches of play.',
    ],
    attacking:
      'Get the wing backs high and early, then cross or cut back to the two strikers. Use the midfield three to switch play quickly.',
    defending:
      'Drop the wing backs in to make a back five. The midfield three stays compact in front.',
    instructions: [
      'Wing backs to stay wide.',
      'The central defensive midfielder on stay back while attacking.',
      'One striker to get in behind, the other to drop and link.',
    ],
    suits: ['Teams with strong wing backs', 'Solid central defence', 'Switching play'],
    difficulty: 'advanced',
    verification: 'carried-over',
  },
];

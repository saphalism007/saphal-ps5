import type { Move } from '../../types';

/*
  Defending.

  FC 27 changed defending more than any other area, and EA stated the changes
  directly: in Competitive, AI defenders no longer start tackles when a dribbler
  comes close, AI interception reach is reduced, and the player you control now
  jockeys faster and tackles from further away than in FC 26.

  The practical result: the game no longer defends for you, and the player you
  are holding is worth far more than the ten you are not. Every entry below is
  written around that.
*/

export const DEFENDING: Move[] = [
  {
    id: 'fc27-def-basic',
    game: 'fc27',
    section: 'defending',
    title: 'Basic defending',
    aka: ['how to defend', 'defending fundamentals'],
    summary:
      'Stay between the attacker and your goal, and do not reach. The hardest habit to learn is pressing no button at all.',
    context: 'defending',
    inputText: 'Left stick only, with no tackle button',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['down-left'], frame: 'absolute' },
        label: 'Get goal side',
        detail: 'Your body between the ball and your goal. That alone stops most attacks.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' },
        label: 'Retreat with him, do not lunge',
        detail: 'Match his movement. Every lunge that misses takes you out of the play entirely.',
        holdMs: 1500,
      },
    ],
    difficulty: 'beginner',
    timing:
      'There is no timing to learn here, which is the point. You are waiting for his mistake, not creating your own.',
    positioning:
      'A yard or two off him, goal side, angled to show him towards the touchline rather than the middle.',
    whenToUse: ['Every defensive situation, as the default, until a tackle is genuinely on.'],
    mistakes: [
      'Running at the ball carrier. This is the single most common defending mistake and it is why you concede.',
      'Holding sprint while defending, which makes turning impossible.',
      'Switching players constantly instead of holding the one who matters.',
    ],
    example:
      'Their winger runs at your full back. Do nothing but stay goal side and back off. He reaches the byline with no angle, and has to pass backwards.',
    beginner:
      'For one whole match, defend without pressing a tackle button. You will concede fewer goals than usual. That is the lesson.',
    advanced:
      'FC 27 gives the manually controlled defender more reach on tackles and interceptions than the AI. Holding one defender well is now worth more than it was.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'basics', 'positioning'],
  },
  {
    id: 'fc27-def-jockey',
    game: 'fc27',
    section: 'defending',
    title: 'Jockeying',
    aka: ['jockey', 'containing', 'holding him up'],
    summary:
      'Holding L2 turns your defender side on and facing the attacker, so he can move backwards and sideways without turning his back.',
    context: 'defending',
    inputText: 'Hold L2',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Hold L2',
        detail: 'The defender opens his body and stays facing the ball.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['down-right'], frame: 'absolute' },
        label: 'Shepherd him wide',
        detail: 'Angle your body so the only way forward is towards the touchline.',
        holdMs: 1500,
      },
    ],
    difficulty: 'beginner',
    timing: 'Hold it from the moment he is within a few yards, and keep holding it. Jockeying is a state, not a press.',
    positioning:
      'Close enough that he cannot shoot or pass freely, far enough that a knock past you does not beat you.',
    whenToUse: [
      'Any time an attacker runs at you with the ball.',
      'Defending the edge of your box, where a lunge would be fatal.',
      'Against a dribbler with skill moves, where staying on your feet is the only answer.',
    ],
    mistakes: [
      'Letting go of L2 to chase, which turns your defender and lets him be beaten.',
      'Jockeying too tight, so a simple touch past you wins the race.',
      'Jockeying in the middle of the pitch when you should be showing him wide.',
    ],
    example:
      'Striker receives on the edge of the box. Hold L2, back off, show him outside. He has no shooting angle and plays it backwards.',
    beginner:
      'Jockeying is the single most valuable habit in defending. Learn it before you learn any tackle.',
    advanced:
      'EA increased manual jockey speed for FC 27 compared with FC 26, so you can now hold a quicker attacker for longer than last year without needing to sprint.',
    combinesWith: ['fc27-def-sprint-jockey', 'fc27-def-standing-tackle'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['defending', 'jockey', 'basics'],
  },
  {
    id: 'fc27-def-sprint-jockey',
    game: 'fc27',
    section: 'defending',
    title: 'Sprint jockeying',
    aka: ['fast jockey', 'sprint contain'],
    summary:
      'Jockeying with sprint added, for keeping pace with a quick attacker. Faster, but far less agile, so it is for recovering ground rather than final defending.',
    context: 'defending',
    inputText: 'Hold L2 + R2',
    steps: [
      {
        buttons: ['l2', 'r2'],
        press: 'hold',
        label: 'Hold L2 and R2',
        detail: 'The defender stays side on but moves at speed.',
        holdMs: 1600,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Release R2 as you catch him',
        detail: 'Drop back to a normal jockey the moment you are level, so you can change direction.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Use it to close a gap, then come off the sprint before he gets close enough to change direction.',
    positioning: 'Approach from an angle that cuts off the inside, so your speed takes away his best option.',
    whenToUse: [
      'Chasing a winger down the line.',
      'Recovering after being beaten.',
      'Closing down a counterattack before it reaches your box.',
    ],
    mistakes: [
      'Staying on sprint jockey as he slows down. He changes direction and you cannot.',
      'Using it inside the box, where agility beats speed every time.',
      'Sprint jockeying from directly behind, which lets him turn either way.',
    ],
    example:
      'Their winger breaks clear down the right. Sprint jockey to get level by the corner of the box, then release R2 and hold a normal jockey as he tries to cut inside.',
    beginner: 'Think of it as two separate tools: sprint to arrive, jockey to defend.',
    advanced: 'The release is the skill. Coming off sprint a beat early is what stops a skill move beating you.',
    combinesWith: ['fc27-def-jockey'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'jockey', 'pace'],
  },
  {
    id: 'fc27-def-standing-tackle',
    game: 'fc27',
    section: 'defending',
    title: 'Standing tackle',
    aka: ['tackle', 'poke tackle', 'stand tackle'],
    summary:
      'A tap of Circle to take the ball off him while staying on your feet. In FC 27 this reaches further than it did.',
    context: 'defending',
    inputText: 'Circle',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey first',
        detail: 'Never tackle from a run. Get set, then take it.',
        holdMs: 1400,
      },
      {
        buttons: ['circle'],
        press: 'tap',
        label: 'Tap Circle as the ball leaves his foot',
        detail: 'Tackle the ball when it is furthest from him, not when it is under his body.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'The moment after his touch, while the ball is travelling and not yet under control. That is the only safe window.',
    positioning: 'Side on and close, with your body already between him and goal in case you miss.',
    whenToUse: [
      'A heavy touch from the attacker.',
      'A dribbler who has run into a dead end.',
      'When you have support behind you, so a miss is not fatal.',
    ],
    mistakes: [
      'Spamming Circle. Each press is a commitment, and a missed one takes you out of position.',
      'Tackling into his body rather than at the ball, which is a foul.',
      'Tackling as the last defender when jockeying would have been enough.',
    ],
    example:
      'Attacker takes a heavy touch at the edge of the box. One tap of Circle and the ball is yours, with your defender still on his feet.',
    beginner:
      'One press, then stop. The habit of holding or repeating Circle causes more goals than it prevents.',
    advanced:
      'EA increased manual standing tackle range for FC 27. You no longer need to be on top of him, which means you can tackle from a safer distance than last year.',
    combinesWith: ['fc27-def-jockey'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['defending', 'tackling'],
  },
  {
    id: 'fc27-def-slide-tackle',
    game: 'fc27',
    section: 'defending',
    title: 'Sliding tackle',
    aka: ['slide tackle', 'slide'],
    summary:
      'A committed dive at the ball. Wins it cleanly or takes you out of the game entirely, with a card as the downside.',
    context: 'defending',
    inputText: 'Square',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['right'], frame: 'absolute' },
        label: 'Come from the side, never from behind',
        detail: 'A slide from behind is a foul whether you win the ball or not.',
        holdMs: 1400,
      },
      {
        buttons: ['square'],
        press: 'tap',
        label: 'Press Square',
        detail: 'Commit fully. There is no half slide.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Only when the ball is clearly away from his foot and you are certain to reach it first.',
    positioning: 'Alongside or in front, never behind, and never as the last defender unless it is certain.',
    whenToUse: [
      'Cutting out a cross or a pass you can clearly reach.',
      'A heavy touch that leaves the ball free.',
      'Last ditch, when the alternative is conceding anyway.',
    ],
    mistakes: [
      'Sliding in the box. A penalty and often a red card.',
      'Sliding from behind, which is a foul even when it looks clean.',
      'Sliding as the last defender when jockeying would have delayed him until help arrived.',
    ],
    example:
      'Their winger pushes the ball ahead to cross. You are level with him and the ball is three yards from his foot: slide across and put it out for a throw.',
    beginner:
      'Treat the slide as unavailable for now. There is almost no situation where a beginner needs it.',
    advanced: 'The best use is intercepting a cross, not tackling a dribbler.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'tackling', 'risk'],
  },
  {
    id: 'fc27-def-shoulder',
    game: 'fc27',
    section: 'defending',
    title: 'Shoulder challenge',
    aka: ['physical challenge', 'bump him off', 'shoulder barge'],
    summary:
      'Running alongside an attacker and leaning into him to knock him off the ball. No tackle button, just body contact.',
    context: 'defending',
    inputText: 'Hold R2 alongside him, with the left stick into his body',
    steps: [
      {
        buttons: ['r2'],
        press: 'hold',
        label: 'Get level with him at pace',
        detail: 'You must be shoulder to shoulder. From behind this is a foul.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'facing' },
        label: 'Lean into him',
        detail: 'Push the stick into his body while running alongside.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'While both of you are running. A shoulder challenge on a standing player is a foul.',
    positioning: 'Level with his shoulder, running the same way.',
    whenToUse: [
      'A winger running down the line with you alongside.',
      'A striker chasing a through ball you can get level with.',
      'When your defender is physically stronger than the attacker.',
    ],
    mistakes: [
      'Challenging from behind, which is a free kick.',
      'Using it against a much stronger attacker, which just bounces you off.',
      'Leaning in before you are level, which trips him.',
    ],
    example:
      'Through ball into the channel. Your centre back gets level with the striker and leans in: the striker loses balance and the ball runs to the keeper.',
    beginner: 'Check the strength difference first. Against a stronger striker this does nothing.',
    advanced:
      'FC 27 adds Off Balance Dribbling, where dribblers with the right Balance, Agility and Dribbling attributes stay in control after a bump. Against those players, a shoulder challenge is less reliable than it used to be.',
    verification: 'carried-over',
    sources: ['fc27-controls-wiki', 'ea-pitch-notes-fc27'],
    note:
      'The exact input is not restated in EA’s FC 27 notes and specialist guides do not list it as a distinct button. Treat the input above as the carried over physical challenge and confirm it in the practice arena.',
    tags: ['defending', 'physical'],
  },
  {
    id: 'fc27-def-switch',
    game: 'fc27',
    section: 'defending',
    title: 'Player switching',
    aka: ['change player', 'switch defender', 'L1 switch'],
    summary:
      'L1 switches to the player the game thinks you want. Useful, imprecise, and the cause of a great many conceded goals.',
    context: 'defending',
    inputText: 'L1',
    steps: [
      {
        buttons: ['l1'],
        press: 'tap',
        label: 'Tap L1 to switch',
        detail: 'Switches to the player nearest the ball, which is not always the one you need.',
        holdMs: 1400,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Then jockey immediately',
        detail: 'Switching without defending afterwards achieves nothing.',
        holdMs: 1400,
      },
    ],
    difficulty: 'beginner',
    timing: 'Switch once, as the ball travels, and then commit to that player.',
    positioning: 'Switch to the player who can get goal side, not simply the one closest to the ball.',
    whenToUse: [
      'As a pass is played to a new attacker.',
      'When the ball moves to a part of the pitch you are not covering.',
    ],
    mistakes: [
      'Tapping L1 repeatedly, which cycles you through players and leaves nobody defending.',
      'Switching away from the defender who was doing the important job.',
      'Switching at the moment a shot is struck, which abandons the block.',
    ],
    example:
      'They switch play to the far winger. One tap of L1 as the ball travels, then hold L2 and meet him as he receives.',
    beginner:
      'Switch once. If the game picks the wrong player, use right stick switching rather than tapping L1 again.',
    advanced:
      'Because FC 27 reduced AI auto tackling in Competitive, the player you are not controlling will hold position rather than tackle. Switching has become a more deliberate decision than it was.',
    combinesWith: ['fc27-def-rstick-switch'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['defending', 'switching'],
  },
  {
    id: 'fc27-def-rstick-switch',
    game: 'fc27',
    section: 'defending',
    title: 'Right stick player switching',
    aka: ['manual switching', 'flick switch', 'precision switching'],
    summary:
      'Flicking the right stick towards the player you want. Precise, instant, and the fix for every bad L1 switch.',
    context: 'defending',
    inputText: 'Flick the right stick towards the player you want',
    steps: [
      {
        stick: { id: 'rstick', dirs: ['up-left'], frame: 'absolute' },
        press: 'flick',
        label: 'Flick towards the player you want',
        detail: 'Direction is relative to the camera. Point at where he is on screen.',
        holdMs: 1500,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey with the player you chose',
        detail: 'You picked him deliberately. Now defend with him.',
        holdMs: 1400,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Flick while the ball is in the air or travelling, so you are set before it arrives.',
    positioning: 'Pick the player who can get between the ball and goal, not the nearest one.',
    whenToUse: [
      'Crosses into the box, where L1 almost always picks the wrong man.',
      'Choosing which defender tracks which runner.',
      'Any time the game has switched you to a player you did not want.',
    ],
    mistakes: [
      'Flicking too far, which overshoots to the player beyond.',
      'Using it in the final moment rather than early, while the ball travels.',
      'Mixing it with repeated L1 presses, so the two fight each other.',
    ],
    example:
      'Cross coming in. Flick the right stick at your centre back on the penalty spot rather than letting L1 give you the full back.',
    beginner:
      'This is worth practising properly. It is the difference between defending crosses and hoping.',
    advanced:
      'Switch before the pass arrives, not after. Defending is mostly a matter of being set a half second earlier than the attacker expects.',
    combinesWith: ['fc27-def-switch'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'switching', 'crosses'],
  },
  {
    id: 'fc27-def-second-man',
    game: 'fc27',
    section: 'defending',
    title: 'Second man press',
    aka: ['second defender', 'call a teammate', 'R1 press'],
    summary:
      'Holding R1 sends a second defender at the ball while you keep control of the first. Two defenders, one of them yours.',
    context: 'defending',
    inputText: 'Hold R1',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey with your defender',
        detail: 'You stay goal side. That never changes.',
        holdMs: 1400,
      },
      {
        buttons: ['l2', 'r1'],
        press: 'hold',
        label: 'Add R1 to send the second man',
        detail: 'A teammate closes in while you hold the line behind him.',
        holdMs: 1600,
      },
    ],
    difficulty: 'intermediate',
    timing:
      'Call him once the attacker is slowed or facing away. Calling a second man at a player running at speed just opens a gap.',
    positioning: 'You behind, the second man in front. If you both go, there is nobody left.',
    whenToUse: [
      'An attacker shielding the ball with his back to goal.',
      'Midfield, where losing the second man is not fatal.',
      'Trapping a player against the touchline.',
    ],
    mistakes: [
      'Holding R1 constantly, which drags your shape apart.',
      'Using it near your own box, where the gap it leaves is dangerous.',
      'Letting go of your own defender once the second man arrives.',
    ],
    example:
      'Their midfielder receives with his back to goal near the touchline. Jockey in front, hold R1 to bring a second man, and he has nowhere to turn.',
    beginner: 'Use it in midfield only to begin with. Near your box it is more risk than reward.',
    advanced:
      'EA increased the distance at which AI teammates mark the ball carrier in FC 27, and said that pressing effectively now means switching to them and defending manually. The second man press buys time; it does not win the ball by itself.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['defending', 'pressing', 'team'],
  },
  {
    id: 'fc27-def-teammate-contain',
    game: 'fc27',
    section: 'defending',
    title: 'Teammate contain',
    aka: ['hold R1', 'AI contain'],
    summary:
      'The same R1 hold, used to keep a teammate between the ball and goal while you set up elsewhere.',
    context: 'defending',
    inputText: 'Hold R1',
    steps: [
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Hold R1',
        detail: 'A teammate holds his ground against the ball carrier.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['down-left'], frame: 'absolute' },
        label: 'Use the time to cover the dangerous pass',
        detail: 'Move your own defender into the passing lane that would actually hurt you.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Hold it while you reposition, then release. It is a stopgap, not a defensive system.',
    positioning: 'Your own player should be covering the pass, not duplicating the contain.',
    whenToUse: [
      'Buying a moment to get your defence back into shape.',
      'Covering a runner while a teammate delays the ball.',
      'Slowing a counterattack while your midfielders recover.',
    ],
    mistakes: [
      'Treating it as a way to defend without defending. It delays, it does not stop.',
      'Holding it near your own box and leaving your controlled player idle.',
      'Expecting the AI teammate to tackle, which in FC 27 Competitive he will not do.',
    ],
    example:
      'They break on the counter. Hold R1 so your midfielder tracks the ball carrier, and use the time to get your centre back goal side of their striker.',
    beginner: 'Think of R1 as the pause button, not the tackle button.',
    advanced:
      'EA stated for FC 27 that AI teammates now mark the ball carrier from a slightly longer distance, and that pressing more effectively requires switching to them. Contain delays the attack so you can fix your shape.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'contain', 'shape'],
  },
  {
    id: 'fc27-def-positioning',
    game: 'fc27',
    section: 'defending',
    title: 'Defensive positioning',
    aka: ['shape', 'defensive shape', 'where to stand'],
    summary:
      'Where your defenders stand decides most goals before any button is pressed. Compact, goal side, and covering the middle.',
    context: 'defending',
    inputText: 'No button. Left stick, and leaving the rest of the team alone.',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' },
        label: 'Drop into shape',
        detail: 'Get the defensive line back level before you think about the ball.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['left'], frame: 'absolute' },
        label: 'Protect the middle',
        detail: 'Show them wide. A cross is a far better outcome than a shot from the D.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Shape comes first, pressure second. Chasing the ball before the shape is set is what pulls it apart.',
    positioning:
      'A compact block between the ball and goal, with the middle covered and the wings conceded.',
    whenToUse: ['Every time you lose the ball, before anything else.'],
    mistakes: [
      'Running your controlled player at the ball and dragging a hole where he was.',
      'Defending with the furthest player from goal rather than the nearest.',
      'Letting the defensive line get stretched by chasing a runner with a centre back.',
    ],
    example:
      'They win the ball in midfield. Instead of charging, you drop your holding midfielder into the gap in front of the back four. The forward pass is no longer on and they play sideways.',
    beginner:
      'When in doubt, run your player back towards your own goal rather than at the ball.',
    advanced:
      'With AI defenders no longer auto tackling in FC 27 Competitive, shape matters more than ever: a well placed block forces mistakes that the AI will no longer make for you.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'positioning', 'shape'],
  },
  {
    id: 'fc27-def-passing-lanes',
    game: 'fc27',
    section: 'defending',
    title: 'Blocking passing lanes',
    aka: ['cutting the lane', 'intercepting', 'cover shadow'],
    summary:
      'Standing in the line of a pass rather than near the player. Interceptions come from position, not from a button.',
    context: 'defending',
    inputText: 'Left stick, standing in the line of the pass',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['up-left'], frame: 'absolute' },
        label: 'Step into the lane',
        detail: 'Put your body on the straight line between the ball and the dangerous receiver.',
        holdMs: 1500,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Hold the position',
        detail: 'Stay there. Moving towards the ball reopens the lane you just closed.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing: 'Get into the lane before the pass is played, which means reading where it is going.',
    positioning: 'Between the passer and the receiver, closer to the receiver than the passer.',
    whenToUse: [
      'An opponent who plays repeatedly into the same striker.',
      'Defending against through balls.',
      'Cutting off the switch to a free winger.',
    ],
    mistakes: [
      'Chasing the ball carrier and leaving the lane wide open.',
      'Standing too close to the passer, where he simply plays around you.',
      'Not holding position once the lane is covered.',
    ],
    example:
      'Every attack goes into their striker’s feet. Put your holding midfielder in that line and the pass stops existing: they have to go wide instead.',
    beginner:
      'Pick one pass they keep playing and stand in it. One change, big difference.',
    advanced:
      'EA reduced AI interception reach in FC 27 while the manually controlled defender reaches further. Standing in the lane yourself now wins balls the AI will not.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'interception', 'positioning'],
  },
  {
    id: 'fc27-def-through-balls',
    game: 'fc27',
    section: 'defending',
    title: 'Defending through balls',
    aka: ['stopping through balls', 'defending the ball over the top'],
    summary:
      'Through balls are beaten before they are played, by the height of your line and by who is covering the space behind it.',
    context: 'defending',
    inputText: 'D-pad to drop the line, left stick to cover the space',
    steps: [
      {
        buttons: ['dpad-down'],
        press: 'tap',
        label: 'Drop the defensive line',
        detail: 'Use your in-match tactics to sit deeper when they keep going over the top.',
        holdMs: 1400,
      },
      {
        stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' },
        label: 'Cover the space, not the striker',
        detail: 'Get between him and goal and start moving before the pass is played.',
        holdMs: 1500,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Start dropping as their passer lifts his head, not once the ball is travelling.',
    positioning:
      'Keep one centre back deeper than the other against a quick striker, so the space behind is covered.',
    whenToUse: [
      'Against a fast striker.',
      'When they have played the same ball over the top twice.',
      'Protecting a lead late in a match.',
    ],
    mistakes: [
      'Holding a high line against pace, which is the most punished mistake in the game.',
      'Stepping up with a centre back to press and leaving a one on one behind.',
      'Switching to the wrong defender and giving away the goal side position.',
    ],
    example:
      'They have played over the top twice. Drop the line, keep your quicker centre back deep, and the third attempt runs harmlessly to the keeper.',
    beginner: 'If a through ball beats you once, change the line. Do not wait to be beaten again.',
    advanced:
      'In FC 27, through passes follow the opponent’s aim exactly rather than steering into open lanes. A defender standing in the lane is now genuinely in the way.',
    combinesWith: ['fc27-def-passing-lanes'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'through balls', 'line'],
  },
  {
    id: 'fc27-def-skill-moves',
    game: 'fc27',
    section: 'defending',
    title: 'Defending against skill moves',
    aka: ['stopping skillers', 'defending tricks'],
    summary:
      'Skill moves beat defenders who commit. Stay on your feet, back off, and let the move finish before you do anything.',
    context: 'defending',
    inputText: 'Hold L2, and nothing else',
    steps: [
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey, and back off',
        detail: 'Give him room. A skill move needs a defender close enough to beat.',
        holdMs: 1600,
      },
      {
        stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' },
        label: 'Retreat until the move ends',
        detail: 'Most skill moves lose the attacker a yard of pace. Wait and take the ball then.',
        holdMs: 1600,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Do nothing while the animation plays. Tackle only once the ball is loose afterwards.',
    positioning: 'Two or three yards off, goal side, showing him wide.',
    whenToUse: [
      'Any opponent who uses skill moves constantly.',
      'Defending one on one in or near your box.',
    ],
    mistakes: [
      'Tackling into the move, which is exactly what it is designed to beat.',
      'Standing too close, which gives the move something to work against.',
      'Panicking and switching players mid move.',
    ],
    example:
      'He throws an elastico at your full back. You hold L2 and back off: the trick plays out, he is a yard slower, and you take it cleanly as he tries to push past.',
    beginner:
      'The counter to skill moves is patience. It really is that simple, and it really is that hard.',
    advanced:
      'FC 27 adds Off Balance Dribbling, so some players stay in control after contact. Against those, backing off and staying on your feet matters even more.',
    combinesWith: ['fc27-def-jockey'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27', 'fc27-controls-wiki'],
    tags: ['defending', 'skill moves', 'patience'],
  },
  {
    id: 'fc27-def-fast-wingers',
    game: 'fc27',
    section: 'defending',
    title: 'Defending against fast wingers',
    aka: ['stopping pace', 'defending wingers'],
    summary:
      'You will not win a footrace. Start deeper, show him the touchline, and accept the cross rather than the cutback.',
    context: 'defending',
    inputText: 'Hold L2, with L2 + R2 only to recover ground',
    steps: [
      {
        stick: { id: 'lstick', dirs: ['down-right'], frame: 'absolute' },
        label: 'Start deeper than feels necessary',
        detail: 'Give yourself a head start on the run you cannot win.',
        holdMs: 1500,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey, angled to show him outside',
        detail: 'Body position decides this, not speed. Take away the inside.',
        holdMs: 1600,
      },
    ],
    difficulty: 'advanced',
    timing: 'Drop off as he receives, not as he runs. Once he is at full speed it is already decided.',
    positioning: 'Goal side and inside, so the only route is towards the corner flag.',
    whenToUse: [
      'Any opponent whose winger is noticeably quicker than your full back.',
      'When you have already been beaten once down that side.',
    ],
    mistakes: [
      'Stepping up to press a quick winger, which is exactly what he wants.',
      'Defending him with a slower player when you could switch to a quicker one.',
      'Letting him come inside onto his stronger foot.',
    ],
    example:
      'Their winger has pace on your full back. Drop him off five yards and angle him outside: he reaches the byline but can only cross from a poor angle.',
    beginner: 'Concede the touchline. The corner flag is a safe place for the ball to end up.',
    advanced:
      'Consider a deeper defensive line and a full back instruction to stay back. Fixing it tactically beats fixing it with reactions.',
    combinesWith: ['fc27-def-jockey', 'fc27-def-sprint-jockey'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'pace', 'wide areas'],
  },
  {
    id: 'fc27-def-in-the-box',
    game: 'fc27',
    section: 'defending',
    title: 'Defending inside the penalty box',
    aka: ['box defending', 'defending crosses', 'penalty area defending'],
    summary:
      'Inside the box, do not tackle. Block the shot, cover the cutback, and let the keeper handle anything in the air.',
    context: 'defending',
    inputText: 'Hold L2, with right stick switching for crosses',
    steps: [
      {
        stick: { id: 'rstick', dirs: ['up-right'], frame: 'absolute' },
        press: 'flick',
        label: 'Pick the right defender early',
        detail: 'While the cross is in the air, flick to the man who can actually reach it.',
        holdMs: 1500,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Jockey into the shooting line',
        detail: 'Body between ball and goal. Do not reach.',
        holdMs: 1600,
      },
    ],
    difficulty: 'advanced',
    timing: 'Everything in the box happens one beat earlier than outside it. Be set before the ball arrives.',
    positioning:
      'Cover the cutback to the penalty spot, which is the highest percentage chance in the game, before anything else.',
    whenToUse: ['Any attack that reaches your penalty area.'],
    mistakes: [
      'Sliding in the box. A penalty is far worse than a corner.',
      'Ball watching while a runner arrives unmarked behind you.',
      'Leaving the cutback open while three defenders mark the near post.',
    ],
    example:
      'Cross from the right. You flick to the centre back covering the penalty spot, hold L2, and the cutback has nowhere to go.',
    beginner:
      'In the box, press nothing but L2. You will concede far fewer penalties and not many more goals.',
    advanced:
      'EA removed automatic positioning in the box at corners for FC 27 and made free movement the default, which cuts both ways. Defenders have to be moved into position manually too.',
    combinesWith: ['fc27-def-rstick-switch'],
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'box', 'crosses'],
  },
  {
    id: 'fc27-def-counterattacks',
    game: 'fc27',
    section: 'defending',
    title: 'Defending counterattacks',
    aka: ['stopping the counter', 'transition defending'],
    summary:
      'The moment you lose the ball is the moment you are most exposed. Delay the first pass, run everyone home, tackle nobody.',
    context: 'defending',
    inputText: 'Hold R1 to contain, left stick to recover',
    steps: [
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Contain the ball carrier',
        detail: 'Delay the forward pass while everyone else runs back.',
        holdMs: 1500,
      },
      {
        stick: { id: 'lstick', dirs: ['down'], frame: 'absolute' },
        label: 'Run your defender home',
        detail: 'Take the shortest line to your own goal, not towards the ball.',
        holdMs: 1600,
      },
    ],
    difficulty: 'advanced',
    timing: 'React the instant possession changes. Half a second of hesitation is the whole counterattack.',
    positioning:
      'Get bodies between the ball and goal. Numbers back matter more than where exactly they stand.',
    whenToUse: [
      'Immediately after losing the ball in the opponent’s half.',
      'Against an opponent who plays direct and fast.',
    ],
    mistakes: [
      'Chasing the man who took the ball from you.',
      'Pressing with a centre back and leaving the line short.',
      'Trying to win it back immediately in a three against two.',
    ],
    example:
      'Your attack breaks down on the edge of their box. Rather than chasing, you contain the carrier and sprint your midfielders home. By the halfway line it is four against three and the danger is gone.',
    beginner: 'Delay, then recover. Winning the ball back is the third priority, not the first.',
    advanced:
      'Keeping one holding midfielder in position during your own attacks is the cheapest counterattack insurance there is.',
    combinesWith: ['fc27-def-teammate-contain'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'transition', 'counter'],
  },
  {
    id: 'fc27-def-pressing',
    game: 'fc27',
    section: 'defending',
    title: 'Pressing and counter pressing',
    aka: ['press', 'gegenpress', 'winning it back'],
    summary:
      'Pressing is a decision to spend energy and shape in exchange for the ball high up the pitch. It must be a choice, not a habit.',
    context: 'defending',
    inputText: 'Hold R1 for the second man, D-pad for the team press',
    steps: [
      {
        buttons: ['dpad-up'],
        press: 'tap',
        label: 'Set the pressing tactic',
        detail: 'Use your in-match tactics rather than chasing with the stick.',
        holdMs: 1400,
      },
      {
        buttons: ['r1'],
        press: 'hold',
        label: 'Add the second man on the ball carrier',
        detail: 'A press is two players arriving, not one chasing.',
        holdMs: 1500,
      },
    ],
    difficulty: 'advanced',
    timing:
      'Press in the first few seconds after losing the ball, while they are still turning. After that, drop into shape instead.',
    positioning: 'Press as a unit from the front. A press where only one player goes is a hole, not a press.',
    whenToUse: [
      'Immediately after losing the ball in their half.',
      'When you need a goal and the risk is acceptable.',
      'Against an opponent who is poor at playing out.',
    ],
    mistakes: [
      'Pressing constantly, which leaves your defence exposed all game.',
      'Pressing with one player while the rest stay deep.',
      'Pressing when losing, late, with no energy left in the team.',
    ],
    example:
      'You lose the ball on the edge of their box. Two players close immediately, their centre back panics into a long ball, and you win it back in their half.',
    beginner:
      'Do not press by default. Dropping into shape is correct far more often than beginners believe.',
    advanced:
      'FC 27 reduced AI auto tackling in Competitive, so a press needs you to switch to the pressing player and defend manually. A press on autopilot now wins the ball far less often.',
    verification: 'official',
    sources: ['ea-pitch-notes-fc27'],
    tags: ['defending', 'pressing', 'tactics'],
  },
  {
    id: 'fc27-def-protect-lead',
    game: 'fc27',
    section: 'defending',
    title: 'Protecting a lead in the final minutes',
    aka: ['game management', 'seeing it out', 'time wasting'],
    summary:
      'Winning late is a separate skill from winning. Drop the line, keep the ball, take no risks, and make them come through you.',
    context: 'defending',
    inputText: 'D-pad for defensive tactics, L2 to shield the ball',
    steps: [
      {
        buttons: ['dpad-down'],
        press: 'tap',
        label: 'Switch to a defensive setup',
        detail: 'Drop the line, narrow the shape, bring the team back.',
        holdMs: 1400,
      },
      {
        buttons: ['l2'],
        press: 'hold',
        label: 'Shield the ball in the corner',
        detail: 'Possession in their corner is the safest place on the pitch.',
        holdMs: 1600,
      },
    ],
    difficulty: 'intermediate',
    timing: 'Change around the seventy fifth minute, not at the ninetieth when they are already camped in your half.',
    positioning: 'Compact and deep, with both full backs at home and the midfield in front of the back four.',
    whenToUse: ['Leading by one goal in the last fifteen minutes.'],
    mistakes: [
      'Continuing to attack and losing the ball in a dangerous position.',
      'Dropping so deep they have a permanent siege and every second ball.',
      'Pressing out of nerves, which opens the gaps they need.',
    ],
    example:
      'One nil up with eight minutes left. Drop the line, keep the ball in the corner when you get it, and make every attack go round the outside.',
    beginner:
      'Keeping the ball is better than clearing it. A clearance gives it straight back.',
    advanced:
      'Mix it. A team that only defends invites pressure. One counterattack that forces a corner can buy two minutes of calm.',
    combinesWith: ['fc27-def-positioning'],
    verification: 'carried-over',
    sources: ['fc27-controls-wiki'],
    tags: ['defending', 'game management', 'tactics'],
  },
];

/* --------------------------------------------- Stop making these mistakes */

export type DefendingMistake = {
  id: string;
  wrong: string;
  why: string;
  instead: string;
  moveId?: string;
};

export const DEFENDING_MISTAKES: DefendingMistake[] = [
  {
    id: 'rushing',
    wrong: 'Running straight at whoever has the ball.',
    why:
      'A defender at full speed cannot change direction. One touch past you and he is through, with you facing the wrong way and out of the game.',
    instead:
      'Hold L2 and back off. Make him come to you, and keep your body between him and the goal.',
    moveId: 'fc27-def-jockey',
  },
  {
    id: 'spam-tackle',
    wrong: 'Pressing Circle over and over.',
    why:
      'Each press commits your defender to an animation. Miss, and you are out of position with nobody covering. Repeated presses also give away fouls in dangerous areas.',
    instead: 'One tap, timed for the moment after his touch, and only when the ball is away from his foot.',
    moveId: 'fc27-def-standing-tackle',
  },
  {
    id: 'slide-in-box',
    wrong: 'Sliding in the penalty area.',
    why: 'A missed slide in the box is a penalty, often a red card, and almost always a goal.',
    instead: 'Jockey and block. A cross or a corner is a perfectly good outcome.',
    moveId: 'fc27-def-slide-tackle',
  },
  {
    id: 'switch-spam',
    wrong: 'Tapping L1 repeatedly to find the right defender.',
    why:
      'Every switch abandons the player who was doing the useful job, and you usually end up controlling somebody at the far side of the pitch.',
    instead: 'Switch once with L1, or flick the right stick directly at the player you want.',
    moveId: 'fc27-def-rstick-switch',
  },
  {
    id: 'high-line-vs-pace',
    wrong: 'Holding a high defensive line against a fast striker.',
    why:
      'One ball over the top beats the whole defence, and in FC 27 that pass goes exactly where your opponent aims it rather than drifting.',
    instead: 'Drop the line, keep a quicker centre back deeper, and defend the space rather than the man.',
    moveId: 'fc27-def-through-balls',
  },
  {
    id: 'press-everything',
    wrong: 'Pressing with everybody, all the time.',
    why:
      'A constant press leaves gaps everywhere and tires the team. In FC 27 the AI no longer tackles for you in Competitive, so an unmanaged press mostly produces running, not turnovers.',
    instead: 'Press in the first seconds after losing the ball. Otherwise, drop into shape.',
    moveId: 'fc27-def-pressing',
  },
  {
    id: 'ball-watching',
    wrong: 'Watching the ball while a runner goes past you.',
    why: 'Crosses are won by whoever moved first. If you are watching the ball, he moved first.',
    instead: 'Pick your defender early with the right stick, and track the runner rather than the ball.',
    moveId: 'fc27-def-in-the-box',
  },
  {
    id: 'centre-back-press',
    wrong: 'Stepping out of the back line with a centre back to press.',
    why: 'The gap he leaves is exactly where a through ball goes, and nobody fills it.',
    instead: 'Press with a midfielder, and keep the back four as a line.',
    moveId: 'fc27-def-positioning',
  },
  {
    id: 'tackle-into-skill',
    wrong: 'Tackling into a skill move.',
    why: 'Skill moves exist to beat a committed defender. Committing is the one thing that makes them work.',
    instead: 'Hold L2, back off, and take the ball once the animation has finished.',
    moveId: 'fc27-def-skill-moves',
  },
  {
    id: 'ignoring-cutback',
    wrong: 'Leaving the cutback open while crowding the near post.',
    why: 'The pull back to the penalty spot is the highest percentage chance in the game, and it is usually unmarked.',
    instead: 'Cover the cutback first. Deal with the near post second.',
    moveId: 'fc27-def-in-the-box',
  },
];

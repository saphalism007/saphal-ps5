import type { SettingAdvice } from '../types';

/*
  Settings worth changing, on the console, on the screen, and in each game.

  Two rules here. Nothing claims to know the owner's hardware, so advice is
  written as "check this and decide" rather than "set it to X". And nothing
  invents a menu path: where a path is given it is one that official
  documentation or the game's own menus use.
*/

const PS = ['ps-support', 'ps5-manual'];
const DS = ['ps-dualsense'];

export const PS5_SETTINGS: SettingAdvice[] = [
  {
    id: 'ps5-perf-mode',
    group: 'Picture and performance',
    where: 'Settings, Saved Data and Game/App Settings, Game Presets',
    setting: 'Performance Mode or Resolution Mode',
    advice: 'Choose Performance Mode.',
    why:
      'Performance Mode targets a higher frame rate. For a football game and a shooter, smoother motion and lower latency beat a sharper picture every time. Individual games can still override this in their own menus.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-120hz',
    group: 'Picture and performance',
    where: 'Settings, Screen and Video, Video Output',
    setting: '120 Hz Output',
    advice: 'Set to Automatic, then check Video Output Information to see what you are actually getting.',
    why:
      'The console will only use it if the screen and the cable support it. The Video Output Information screen tells you the truth rather than what you hope is happening.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-vrr',
    group: 'Picture and performance',
    where: 'Settings, Screen and Video, Video Output, VRR',
    setting: 'Variable refresh rate',
    advice: 'Turn it on if your screen supports it, including Apply to Unsupported Games.',
    why:
      'VRR smooths out uneven frame pacing. If the screen does not support it the option will be greyed out, which answers the question for you.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-hdr',
    group: 'Picture and performance',
    where: 'Settings, Screen and Video, Video Output, HDR',
    setting: 'HDR',
    advice: 'Set to On When Supported and run Adjust HDR. If the picture looks washed out, turn it off.',
    why:
      'HDR on a screen that handles it badly looks worse than no HDR at all. The adjustment screens are three pictures and take a minute.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-wired',
    group: 'Online play',
    where: 'Settings, Network, Settings, Set Up Internet Connection',
    setting: 'Wired against wireless',
    advice: 'Use a cable if you can reach the router at all.',
    why:
      'Wireless adds variable delay, and variable delay is what makes an online match feel unresponsive in a way that raw speed does not explain. This is the single biggest change most players can make to how online football feels.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-rest',
    group: 'Console',
    where: 'Settings, System, Power Saving',
    setting: 'Features Available in Rest Mode',
    advice: 'Keep Supply Power to USB Ports on, and Stay Connected to the Internet on.',
    why: 'Controllers charge overnight and games update themselves, so you are not waiting on a download when you sit down to play.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-updates',
    group: 'Console',
    where: 'Settings, Saved Data and Game/App Settings, Automatic Updates',
    setting: 'Auto-Download and Auto-Install',
    advice: 'Turn both on.',
    why: 'These three games patch constantly, and a forced update at the moment you want to play is avoidable.',
    verification: 'official', sources: PS,
  },
  {
    id: 'ps5-triggers',
    group: 'Controller',
    where: 'Settings, Accessibility, Controllers, or a game’s own settings',
    setting: 'Adaptive trigger effect and vibration intensity',
    advice: 'Try turning trigger effects off and see whether your inputs feel faster.',
    why:
      'Trigger resistance is a feature in a driving game and friction in a football game. Many competitive players turn it off. It costs nothing to try for a session.',
    verification: 'official', sources: DS,
  },
  {
    id: 'ps5-capture',
    group: 'Console',
    where: 'Settings, Captures and Broadcasts',
    setting: 'Shortcuts for Create Button, and video clip length',
    advice: 'Set the Create button to Press for Recent Gameplay, and raise the clip length.',
    why: 'You cannot plan a good goal. Recording the last few minutes after it happens is the only way to keep one.',
    verification: 'official', sources: PS,
  },
];

export const DISPLAY_SETTINGS: SettingAdvice[] = [
  {
    id: 'mon-game-mode',
    group: 'Monitor',
    where: 'The monitor’s own on screen menu',
    setting: 'Game Mode, or low latency mode',
    advice: 'On. Always.',
    why:
      'Game Mode switches off the picture processing that adds delay between the console sending a frame and you seeing it. Every other setting on this page matters less than this one.',
    verification: 'community',
  },
  {
    id: 'mon-refresh',
    group: 'Monitor',
    where: 'The monitor’s own menu, plus the console’s Video Output Information',
    setting: 'Refresh rate',
    advice: 'Set the monitor to its highest refresh rate, then check what the console reports it is sending.',
    why:
      'A monitor advertised at a high refresh rate may run lower over a given input or at a given resolution. The console screen tells you what is actually being sent, which is the number that matters.',
    verification: 'community',
    note:
      'A PlayStation 5 outputs at most 120 Hz in games, so a monitor rated above that will not be driven to its full rate by this console whatever the box says.',
  },
  {
    id: 'mon-overdrive',
    group: 'Monitor',
    where: 'The monitor’s own menu',
    setting: 'Overdrive or response time',
    advice: 'Use the middle setting rather than the fastest.',
    why:
      'The fastest overdrive setting usually introduces visible overshoot behind moving objects. The middle setting is almost always the cleanest.',
    verification: 'community',
  },
  {
    id: 'mon-freesync',
    group: 'Monitor',
    where: 'The monitor’s own menu',
    setting: 'Adaptive sync, FreeSync or VRR',
    advice: 'On, and then turn VRR on at the console too.',
    why: 'Both ends have to agree before variable refresh does anything.',
    verification: 'community',
  },
  {
    id: 'mon-cable',
    group: 'Cables',
    where: 'The cable itself',
    setting: 'HDMI cable',
    advice: 'Use the cable that came in the console box unless you have a reason not to.',
    why:
      'The supplied cable supports everything the console can output. A random older cable is a common and completely invisible cause of a lower refresh rate.',
    verification: 'official', sources: PS,
  },
  {
    id: 'mon-sound',
    group: 'Sound',
    where: 'Settings, Sound, Audio Output',
    setting: 'Output device and 3D audio',
    advice:
      'Pick the device the sound actually comes out of, then decide on 3D audio by ear.',
    why:
      '3D audio is designed for headphones. Through small desk speakers it can thin the sound out rather than place it. There is no right answer, only the one that sounds better on your setup.',
    verification: 'official', sources: PS,
  },
];

export const FC27_SETTINGS: SettingAdvice[] = [
  {
    id: 'fc-camera',
    group: 'Camera',
    where: 'Settings, Game Settings, Camera',
    setting: 'Camera type, height and zoom',
    advice: 'Try Tele Broadcast with height and zoom raised, and play a full match before judging it.',
    why:
      'A wider view shows more runs and more of the shape in front of you. Almost every competitive player uses a wider camera than the default, and it is the single change that most improves passing decisions.',
    verification: 'community', sources: ['fc27-controls-fifplay'],
  },
  {
    id: 'fc-controls-scheme',
    group: 'Controls',
    where: 'Settings, Controller Settings',
    setting: 'Control scheme',
    advice: 'Confirm you are on Classic, which is what every tutorial in this app describes.',
    why:
      'EA ships four schemes. If a control in this app does nothing, the scheme is the first thing to check, before you assume the app is wrong.',
    verification: 'official', sources: ['ea-able-fc27'],
  },
  {
    id: 'fc-defending',
    group: 'Controls',
    where: 'Settings, Game Settings, Defending',
    setting: 'Defending type',
    advice: 'Use Tactical Defending and learn to jockey rather than switching to a more automatic option.',
    why:
      'Automatic defending feels easier for a week and then stops improving. Everything in the defending section of this app assumes you are controlling the tackle yourself.',
    verification: 'community', sources: ['fc27-controls-fifplay'],
  },
  {
    id: 'fc-auto-switch',
    group: 'Controls',
    where: 'Settings, Game Settings, Auto Switching',
    setting: 'Auto switching move assistance',
    advice: 'Set it low, or off, once you are comfortable switching manually.',
    why:
      'Automatic switching takes the player you wanted and gives you one running the wrong way. Switching with the right stick yourself is slower for a week and much better after that.',
    verification: 'community', sources: ['fc27-controls-fifplay'],
  },
  {
    id: 'fc-timed-finishing',
    group: 'Gameplay',
    where: 'Settings, Game Settings',
    setting: 'Timed finishing',
    advice: 'Leave it off until your normal finishing is reliable.',
    why:
      'A mistimed second press is worse than no second press. Turn it on when you are already scoring the chances you should.',
    verification: 'community', sources: ['fc27-controls-fifplay'],
  },
  {
    id: 'fc-radar',
    group: 'Display',
    where: 'Settings, Game Settings, Visual',
    setting: 'Radar or player indicator',
    advice: 'Use the 2D radar with player names on.',
    why: 'You cannot pass to a run you cannot see. The radar is where most of a good passer’s information comes from.',
    verification: 'community', sources: ['fc27-controls-fifplay'],
  },
];

export const GTA6_SETTINGS: SettingAdvice[] = [
  {
    id: 'gta-scheme',
    group: 'Controls',
    where: 'Settings, Control Scheme',
    setting: 'Control scheme',
    advice: 'Open this screen once and read it properly.',
    why:
      'This app marks several GTA VI mappings unverified because specialist references disagree. Your own control scheme screen settles every one of them in thirty seconds.',
    verification: 'community', sources: ['gta6-controls-mobalytics'],
  },
  {
    id: 'gta-aim',
    group: 'Combat',
    where: 'Settings, Gameplay, Targeting',
    setting: 'Aiming mode',
    advice: 'Try free aim once you are comfortable. Assisted aim until then.',
    why:
      'Assisted aim is faster in a crowd and a crutch in a gunfight. Free aim is harder for a few hours and better forever after, and it is how the shooting is designed to feel.',
    verification: 'unverified', sources: ['gta6-controls-mobalytics'],
    note: 'The exact names of the targeting options in GTA VI are not confirmed. The principle holds whatever they are called.',
  },
  {
    id: 'gta-sensitivity',
    group: 'Combat',
    where: 'Settings, Controls',
    setting: 'Look and aim sensitivity',
    advice: 'Lower the aim sensitivity below the look sensitivity.',
    why:
      'You want to turn quickly and aim precisely, and those want different numbers. Most games let you separate them and most players never do.',
    verification: 'unverified', sources: ['gta6-controls-outsider'],
  },
];

export const MW4_SETTINGS: SettingAdvice[] = [
  {
    id: 'mw-layout',
    group: 'Controls',
    where: 'Settings, Controller, Button Layout Preset',
    setting: 'Button layout',
    advice: 'Switch to Tactical.',
    why:
      'Tactical moves crouch and slide to the right stick click, so you can slide without taking your thumb off the aim stick. It is the most common change competitive players make, and it is worth the week it takes to rewire.',
    verification: 'community', sources: ['mw4-settings-scuf', 'mw4-controls-keymap'],
  },
  {
    id: 'mw-sensitivity',
    group: 'Aim',
    where: 'Settings, Controller, Sensitivity',
    setting: 'Horizontal and vertical sensitivity',
    advice: 'Start lower than feels natural, and change one value per session.',
    why:
      'If you consistently fly past targets, your sensitivity is too high. Most players run higher than they can actually control because turning quickly feels good in the menu.',
    verification: 'community', sources: ['mw4-settings-scuf'],
  },
  {
    id: 'mw-ads-sens',
    group: 'Aim',
    where: 'Settings, Controller, Sensitivity',
    setting: 'ADS sensitivity multiplier',
    advice: 'Set it below 1.00 so aiming down sights is slower than hip movement.',
    why: 'Turning and aiming are different jobs. Slower sights make small corrections possible.',
    verification: 'community', sources: ['mw4-settings-scuf'],
  },
  {
    id: 'mw-deadzone',
    group: 'Aim',
    where: 'Settings, Controller, Deadzone',
    setting: 'Stick deadzone',
    advice: 'Lower it until your aim drifts with your hands off the sticks, then raise it one step.',
    why:
      'A large deadzone throws away the first part of every stick movement, which is exactly the part you use for small corrections. The default is set for worn controllers.',
    verification: 'community', sources: ['mw4-settings-scuf'],
  },
  {
    id: 'mw-fov',
    group: 'Display',
    where: 'Settings, Graphics, View',
    setting: 'Field of view',
    advice: 'Raise it, but not to the maximum.',
    why:
      'A wider view shows more of the flanks and makes distant enemies smaller. Somewhere above the default and below the maximum is where most players land.',
    verification: 'community', sources: ['mw4-settings-scuf'],
  },
  {
    id: 'mw-audio',
    group: 'Sound',
    where: 'Settings, Audio',
    setting: 'Audio mix',
    advice: 'Use the headphones mix, and turn the music down.',
    why:
      'Footsteps are information. Music is not. The headphone mix compresses the range so quiet sounds stay audible.',
    verification: 'community', sources: ['mw4-settings-scuf'],
  },
];

export const SETTING_GROUPS = [
  { id: 'ps5', title: 'PlayStation 5', blurb: 'The console itself, and the settings most people never open.', items: PS5_SETTINGS },
  { id: 'display', title: 'Screen and sound', blurb: 'Where most of the performance people pay for quietly disappears.', items: DISPLAY_SETTINGS },
  { id: 'fc27', title: 'EA Sports FC 27', blurb: 'Camera, controls and the options that decide how the game plays.', items: FC27_SETTINGS },
  { id: 'gta6', title: 'Grand Theft Auto VI', blurb: 'Control scheme and aiming.', items: GTA6_SETTINGS },
  { id: 'mw4', title: 'Modern Warfare 4', blurb: 'Layout, sensitivity and the settings that decide gunfights.', items: MW4_SETTINGS },
] as const;

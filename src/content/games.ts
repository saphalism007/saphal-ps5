import type { GameMeta, SectionMeta } from '../types';

export const GAMES: GameMeta[] = [
  {
    id: 'fc27',
    title: 'EA Sports FC 27',
    shortTitle: 'FC 27',
    publisher: 'Electronic Arts',
    released: '25 September 2026',
    platformNote: 'PlayStation 5, PlayStation 4, Xbox Series X and S, PC and Nintendo Switch. This app covers the PlayStation 5 DualSense layout.',
    tagline: 'Passing, finishing, defending and skill moves, taught one mechanic at a time.',
    primary: true,
    contexts: [
      { id: 'attacking', title: 'Attacking', blurb: 'What each button does when your team has the ball.' },
      { id: 'defending', title: 'Defending', blurb: 'The same buttons change job entirely when you lose it.' },
      { id: 'setPiece', title: 'Set pieces', blurb: 'Free kicks, corners, penalties and throw-ins run on their own scheme.' },
      { id: 'goalkeeper', title: 'Goalkeeper', blurb: 'When you take manual control of the keeper.' },
      { id: 'menu', title: 'Menus', blurb: 'Navigation, tactics and quick substitutions during a match.' },
    ],
    statusNote:
      'FC 27 changed several mechanics that older guides still describe the old way. Everything EA restated for this edition is marked Official. Inputs carried over from FC 26 are marked Carried over, so you know which to confirm in the game controls menu.',
  },
  {
    id: 'gta6',
    title: 'Grand Theft Auto VI',
    shortTitle: 'GTA VI',
    publisher: 'Rockstar Games',
    released: '19 November 2026',
    platformNote: 'PlayStation 5 and Xbox Series X and S. No PC release has been announced.',
    tagline: 'Driving, shooting, stealth and staying ahead of the police in Leonida.',
    contexts: [
      { id: 'onFoot', title: 'On foot', blurb: 'Moving, climbing, swimming and interacting.' },
      { id: 'driving', title: 'Driving', blurb: 'Cars, bikes, boats and aircraft.' },
      { id: 'combat', title: 'Combat', blurb: 'Aiming, shooting, cover and weapon handling.' },
      { id: 'stealth', title: 'Stealth', blurb: 'Staying unseen, and what to do once you are not.' },
    ],
    statusNote:
      'Rockstar has not published a controls page of the kind EA publishes. Everything here is cross checked across specialist references, and anything those references disagree on is marked Unverified rather than guessed. The game’s own Settings, Control Scheme screen is the final word.',
  },
  {
    id: 'mw4',
    title: 'Call of Duty: Modern Warfare 4',
    shortTitle: 'Modern Warfare 4',
    publisher: 'Activision',
    released: '23 October 2026',
    platformNote: 'PlayStation 5, Xbox Series X and S, PC and Nintendo Switch 2. The fourth and final game of the rebooted Modern Warfare run.',
    tagline: 'Movement, aim and loadouts, built around the button layout you actually use.',
    contexts: [
      { id: 'movement', title: 'Movement', blurb: 'Sprinting, sliding, diving, mantling and stance.' },
      { id: 'gunplay', title: 'Gunplay', blurb: 'Aiming down sights, firing, reloading and recoil.' },
      { id: 'equipment', title: 'Equipment', blurb: 'Grenades, tacticals, field upgrades and killstreaks.' },
    ],
    statusNote:
      'Call of Duty ships several button layouts and most players do not use the default. This app states which layout each control belongs to. Movement settings such as sprint and slide behaviour change what a button does, so those are called out on every move they affect.',
  },
];

export const GAME_BY_ID = new Map(GAMES.map((g) => [g.id, g]));

/* ----------------------------------------------------------- FC 27 sections */

export const FC27_SECTIONS: SectionMeta[] = [
  { id: 'controller', game: 'fc27', title: 'Controller guide', blurb: 'Every button, in every context. Click one to read what it does.', icon: 'Gamepad2' },
  { id: 'attacking', game: 'fc27', title: 'Attacking', blurb: 'Movement, runs, crossing and breaking a defensive line.', icon: 'Swords' },
  { id: 'passing', game: 'fc27', title: 'Passing academy', blurb: 'Every pass type, when to use it, and how to pass under pressure.', icon: 'Share2' },
  { id: 'dribbling', game: 'fc27', title: 'Dribbling', blurb: 'Close control, agile dribbling, shielding and beating a defender without a trick.', icon: 'Footprints' },
  { id: 'shooting', game: 'fc27', title: 'Shooting and finishing', blurb: 'Finesse, power, chip, volleys and one on ones.', icon: 'Target' },
  { id: 'defending', game: 'fc27', title: 'Defending', blurb: 'Jockeying, tackling, pressing and protecting a lead.', icon: 'Shield' },
  { id: 'goalkeeping', game: 'fc27', title: 'Goalkeeping', blurb: 'Rushing out, moving the keeper yourself, saving penalties and starting attacks.', icon: 'Hand' },
  { id: 'skills', game: 'fc27', title: 'Skill moves academy', blurb: 'One to five star moves, with the stick sequence shown step by step.', icon: 'Sparkle' },
  { id: 'setpieces', game: 'fc27', title: 'Set pieces', blurb: 'Free kicks, penalties, corners and throw-ins.', icon: 'Flag' },
  { id: 'tactics', game: 'fc27', title: 'Tactical masterclass', blurb: 'Build-up, pressing, width, depth and how to read an opponent.', icon: 'Brain' },
  { id: 'formations', game: 'fc27', title: 'Formations', blurb: 'Six shapes, with roles, strengths and the matching approach.', icon: 'LayoutGrid' },
  { id: 'celebrations', game: 'fc27', title: 'Celebrations', blurb: 'Signature, random, running and the FC 27 additions. Plus how to skip one.', icon: 'PartyPopper' },
  { id: 'guides', game: 'fc27', title: 'Guide library', blurb: 'The owner\u2019s own link library, by topic, pointing at current videos and databases.', icon: 'Library' },
  { id: 'settings', game: 'fc27', title: 'Settings to use', blurb: 'Camera, controls and the options that decide how the game plays.', icon: 'SlidersHorizontal' },
  { id: 'training', game: 'fc27', title: 'Practice centre', blurb: 'Drills with a measurable target, and a path from beginner to advanced.', icon: 'Dumbbell' },
  { id: 'test', game: 'fc27', title: 'Test me', blurb: 'The app asks for the input and you answer from memory. The only way to find out which ones you actually know.', icon: 'Brain' },
  { id: 'cheatsheet', game: 'fc27', title: 'Cheat sheet', blurb: 'Every control on one page, with nothing in the way. Made to be scanned mid match, or printed.', icon: 'FileText' },
];

export const SECTION_BY_ID = new Map(FC27_SECTIONS.map((s) => [s.id, s]));

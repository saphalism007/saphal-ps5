import type { Source } from '../types';

/*
  Every claim in this app that could be wrong points at one of these.
  Official sources come first. Where only specialist references cover a
  mechanic, the tutorial is marked "Cross checked" rather than "Official".

  When a control is corrected, update the move's `verification` and `sources`
  here and in the move, not the prose.
*/

export const SOURCES: Source[] = [
  /* ------------------------------------------------------- EA Sports FC 27 */
  {
    id: 'ea-pitch-notes-fc27',
    title: 'FC 27 Pitch Notes: gameplay deep dive',
    publisher: 'Electronic Arts',
    url: 'https://www.ea.com/games/ea-sports-fc/fc-27/news/pitch-notes-fc27-gameplay-deep-dive',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'EA’s own account of what changed in FC 27. The source for Avoidance, triggered curved runs, Pass and Follow, the crossing and corner rework, the through pass and dinked pass changes, and the defending changes.',
  },
  {
    id: 'ea-able-fc27',
    title: 'EA Sports FC 27 accessibility resources',
    publisher: 'Electronic Arts',
    url: 'https://www.ea.com/able/resources/ea-sports-fc/fc-27',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'Lists the four control schemes (Classic, Alternate, Two Button, One Button) and the PlayStation 5 specific controller options, including trigger resistance and vibration.',
  },
  {
    id: 'wikipedia-fc27',
    title: 'EA Sports FC 27',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/EA_Sports_FC_27',
    kind: 'community',
    retrieved: '2026-12-10',
    note: 'Release date and platforms.',
  },
  {
    id: 'futgg-fc27-release',
    title: 'FC 27 release date and early access times',
    publisher: 'FUT.GG',
    url: 'https://www.fut.gg/news/ea-fc-27-release-date-early-access-times-us/',
    kind: 'specialist',
    retrieved: '2026-12-10',
  },
  {
    id: 'fc27-skills-realsport',
    title: 'FC 27 skill moves guide: controls and meta techniques',
    publisher: 'RealSport101',
    url: 'https://realsport101.com/article/fc-27-skill-moves-guide-new-skills-meta-techniques',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Specialist reference for the FC 27 skill move list. Not an EA page, so skill move entries drawn from it are marked Cross checked.',
  },
  {
    id: 'fc27-skills-dotesports',
    title: 'All skill moves in EA Sports FC 27 and how to perform them',
    publisher: 'Dot Esports',
    url: 'https://dotesports.com/ea-sports-fc/guides/ea-sports-fc-27-skills',
    kind: 'specialist',
    retrieved: '2026-12-10',
  },
  {
    id: 'fc27-controls-wiki',
    title: 'EA Sports FC 27 controls',
    publisher: 'easports-fc27.wiki',
    url: 'https://easports-fc27.wiki/guides/controls/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Community maintained control listing used to cross check carried over inputs.',
  },

  /* -------------------------------------------------------- Grand Theft Auto VI */
  {
    id: 'gta6-forbes-launch',
    title: 'GTA VI release date and time on PS5 and Xbox Series X',
    publisher: 'Forbes',
    url: 'https://www.forbes.com/sites/erikkain/2026/11/16/gta-6-release-date-time-ps5-xbox-series-x-download-size-day-one-update/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Launch timing and platforms.',
  },
  {
    id: 'gta6-controls-mobalytics',
    title: 'GTA 6 controls, PlayStation 5 button scheme',
    publisher: 'Mobalytics',
    url: 'https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-playstation-5-controls',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'One of several specialist control listings. Sources disagree on a few mappings, which are marked Unverified in the app.',
  },
  {
    id: 'gta6-controls-outsider',
    title: 'GTA 6 controls: full PS5 and Xbox button layout',
    publisher: 'Outsider Gaming',
    url: 'https://outsidergaming.com/gta-6-controls/',
    kind: 'specialist',
    retrieved: '2026-12-10',
  },

  /* ----------------------------------------- Call of Duty: Modern Warfare 4 */
  {
    id: 'cod-blog-mw4-launch',
    title: 'Modern Warfare 4 launches October 23 as a standalone release',
    publisher: 'Activision, Call of Duty blog',
    url: 'https://www.callofduty.com/blog/2026/10/call-of-duty-intel-modern-warfare-4-launch-xbox-game-pass',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'Release date and how the game is sold.',
  },
  {
    id: 'wikipedia-mw4',
    title: 'Call of Duty: Modern Warfare 4',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Call_of_Duty:_Modern_Warfare_4',
    kind: 'community',
    retrieved: '2026-12-10',
    note: 'Platforms, including PlayStation 5, and where it sits in the rebooted Modern Warfare run.',
  },
  {
    id: 'mw4-settings-scuf',
    title: 'Best controller settings for Modern Warfare 4',
    publisher: 'SCUF Gaming',
    url: 'https://www.scufgaming.com/us/en/gaming/games/call-of-duty-modern-warfare-4/best-controller-settings/',
    kind: 'specialist',
    retrieved: '2026-12-10',
  },
  {
    id: 'mw4-controls-keymap',
    title: 'Call of Duty: Modern Warfare 4 controls and best keybinds',
    publisher: 'Keymap Labs',
    url: 'https://keymap.io/controls/modern-warfare-4/',
    kind: 'specialist',
    retrieved: '2026-12-10',
  },

  /* ------------------------------------------------------------- PlayStation */
  {
    id: 'ps-dualsense',
    title: 'DualSense wireless controller',
    publisher: 'Sony Interactive Entertainment',
    url: 'https://www.playstation.com/accessories/dualsense-wireless-controller/',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'Controller hardware: adaptive triggers, haptic feedback, the touchpad and the button names used throughout this app.',
  },
  /* ------------------------------------- added for celebrations and keeping */
  {
    id: 'fc27-controls-fifplay',
    title: 'FC 27 Controls',
    publisher: 'FIFPlay',
    url: 'https://www.fifplay.com/fc-27-controls/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'A complete PlayStation control list including goalkeeping and set pieces. One of the references the owner already keeps in their own notes.',
  },
  {
    id: 'fc27-controls-fifauteam',
    title: 'FC 27 Controls List',
    publisher: 'FUT Team',
    url: 'https://fifauteam.com/fc-27-controls/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Controls with a press, hold and tap legend. Used here to cross check the goalkeeper and celebration inputs.',
  },
  {
    id: 'fc27-celebrations-driffle',
    title: 'FC 27 Celebrations: all controls',
    publisher: 'Driffle',
    url: 'https://driffle.com/blog/ea-fc-27-celebrations-controls-guide-for-ps-xbox-pc/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Celebration inputs for PlayStation. Agrees with other references on the common ones and differs on several of the rarer ones.',
  },
  {
    id: 'fc27-celebrations-futfc',
    title: 'FC 27 Celebrations: all controls for PS5 and Xbox',
    publisher: 'futfc.gg',
    url: 'https://futfc.gg/fc-27-celebrations/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Second celebration reference, used to find where the guides disagree.',
  },
  {
    id: 'fc27-trivela-futfc',
    title: 'FC 27 Trivela: controls',
    publisher: 'futfc.gg',
    url: 'https://futfc.gg/fc-27-trivela/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'The outside of the boot shot, which FC 27 labels a Flair Shot.',
  },
  {
    id: 'fc27-bicycle-dotesports',
    title: 'FC 27 bicycle kick: button inputs',
    publisher: 'Dot Esports',
    url: 'https://dotesports.com/ea-sports-fc/guides/ea-fc-27-bicycle-kick',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Disputed. This guide gives an input, other references say FC 27 has no dedicated bicycle kick button at all.',
  },
  {
    id: 'fc27-keeper-futshop',
    title: 'Moving your goalkeeper manually in FC 27',
    publisher: 'FUT Shop',
    url: 'https://futshopuk.com/en/blog/how-to-move-goalkeeper-manually-ea-fc-27',
    kind: 'community',
    retrieved: '2026-12-10',
    note: 'Manual keeper control, timing and the mistakes that follow from rushing out.',
  },
  {
    id: 'gta6-cheats-gamesradar',
    title: 'All GTA 6 cheats and how to unlock them',
    publisher: 'GamesRadar',
    url: 'https://www.gamesradar.com/games/grand-theft-auto/gta-6-cheats/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Cheat names and unlock conditions. Sources disagree on how many are confirmed, so this app lists names and mechanics rather than sequences.',
  },
  {
    id: 'gta6-cheats-rarethief',
    title: 'All GTA VI cheat codes for PS5 and Xbox',
    publisher: 'Rare Thief',
    url: 'https://rarethief.com/all-gta-vi-cheat-codes/',
    kind: 'specialist',
    retrieved: '2026-12-10',
    note: 'Second cheat reference. Differs from the first on both the count and several unlock conditions.',
  },
  {
    id: 'ps-support',
    title: 'PlayStation Support',
    publisher: 'Sony Interactive Entertainment',
    url: 'https://www.playstation.com/support/',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'Official console help, used for the console settings advice.',
  },
  {
    id: 'ps5-manual',
    title: 'PS5 user guide',
    publisher: 'Sony Interactive Entertainment',
    url: 'https://manuals.playstation.net/document/en/ps5/',
    kind: 'official',
    retrieved: '2026-12-10',
    note: 'The official manual, which is the authority for what each console setting does.',
  },
];

export const SOURCE_BY_ID = new Map(SOURCES.map((s) => [s.id, s]));

export function sourcesFor(ids: string[] | undefined): Source[] {
  if (!ids) return [];
  return ids.map((id) => SOURCE_BY_ID.get(id)).filter((s): s is Source => Boolean(s));
}

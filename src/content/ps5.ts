import type { ConsoleTip, ConsoleTopic } from '../types';

/*
  The PS5 itself.

  Everything here is from PlayStation's own support pages, because a wrong
  instruction about storage or Safe Mode costs a great deal more than a
  wrong instruction about a skill move. Menu names are written the way the
  console writes them. Where a page did not say something, it is not here.
*/

export const CONSOLE_TOPICS: { id: ConsoleTopic; title: string; blurb: string; icon: string }[] = [
  {
    id: 'storage',
    title: 'Storage',
    blurb: 'Adding a drive, and the rules that stop you buying the wrong one.',
    icon: 'Package',
  },
  {
    id: 'power',
    title: 'Rest mode and power',
    blurb: 'What the console keeps doing while it looks like it is off.',
    icon: 'Zap',
  },
  {
    id: 'games',
    title: 'Game defaults',
    blurb: 'Settings you can make once instead of in every game you start.',
    icon: 'SlidersHorizontal',
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    blurb: 'Remapping buttons and having the console read itself out.',
    icon: 'Hand',
  },
  {
    id: 'fixing',
    title: 'When it misbehaves',
    blurb: 'Safe Mode, in the order least likely to lose anything.',
    icon: 'ShieldAlert',
  },
];

export const CONSOLE_TIPS: ConsoleTip[] = [
  /* ------------------------------------------------------------- storage */
  {
    id: 'ps5-m2-requirements',
    topic: 'storage',
    title: 'What an M.2 drive has to be',
    summary:
      'The PS5 takes a second internal drive, but it is fussy about which one, and most of the returns are people who bought on price alone.',
    where: 'Settings, Storage, M.2 SSD Storage',
    points: [
      'PCIe Gen4 x4 M.2 NVMe, Key M. A Gen3 drive does not qualify.',
      '250GB to 8TB.',
      'PlayStation recommends 5,500MB/s sequential read or faster. It is a recommendation rather than a floor.',
      'Length 2230, 2242, 2260, 2280 or 22110. The 2280 size is the common one.',
      'With its cooling fitted: at most 25mm wide, and 11.25mm thick, of which 8.0mm may sit above the board and 2.45mm below.',
    ],
    caution:
      'Cooling is not optional. PlayStation says to use a heat sink or heat transfer sheet, and not to add a second heatsink to a drive that already has one, because stacking them works worse than the built in one alone.',
    verification: 'official',
    sources: ['ps-m2-ssd'],
  },

  /* --------------------------------------------------------------- power */
  {
    id: 'ps5-rest-mode-features',
    topic: 'power',
    title: 'What rest mode keeps doing',
    summary:
      'Rest mode is not off. Two things carry on if you let them, and each has a power cost, which is the whole of the decision.',
    where: 'Settings, System, Power Saving, Features Available in Rest Mode',
    points: [
      'Supply Power to USB Ports keeps a controller charging. You can cap it, for example at three hours, after which the console drops its draw.',
      'Stay Connected to the Internet lets downloads carry on, including games bought in the PlayStation App and pre-orders.',
      'PlayStation puts rest at roughly 0.3W on its own, against about 4.65W with USB power on and about 0.84W with the internet on, for the model it publishes figures for.',
      'If you charge the controller while you play, or on a dock, USB power in rest mode is buying you nothing.',
    ],
    verification: 'official',
    sources: ['ps-power-saving'],
  },
  {
    id: 'ps5-auto-updates',
    topic: 'power',
    title: 'Why the update is downloaded but not installed',
    summary:
      'An overnight download that still makes you wait in the morning is doing exactly what it was told. Downloading and installing are two settings, not one.',
    where: 'Settings, Saved Data and Game/App Settings, Automatic Updates',
    points: [
      'Auto-Download fetches updates in rest mode.',
      'Installing waits until you come back to the game, so you get the choice.',
      'It needs Stay Connected to the Internet turned on in the rest mode settings, or there is nothing to download over.',
    ],
    verification: 'official',
    sources: ['ps-auto-updates', 'ps-power-saving'],
  },

  /* --------------------------------------------------------------- games */
  {
    id: 'ps5-game-presets',
    topic: 'games',
    title: 'Set it once, not in every game',
    summary:
      'Game Presets answer the questions a new game asks you before you have played a minute of it. Set them once and most games stop asking.',
    where: 'Settings, Saved Data and Game/App Settings, Game Presets',
    points: [
      'Difficulty, applied before you start, in games that offer a choice of difficulty.',
      'Performance Mode or Resolution Mode: smoother motion, or higher graphical quality.',
      'Camera pan and tilt, vertically and horizontally, for first person and third person separately.',
      'Subtitles on by default.',
    ],
    caution:
      'PS5 games only, and PlayStation says some settings will not apply to all of them. A game that offers the same choice in its own menu is the one to trust.',
    verification: 'official',
    sources: ['ps-game-presets'],
  },

  /* ------------------------------------------------------- accessibility */
  {
    id: 'ps5-button-remap',
    topic: 'accessibility',
    title: 'Move a button somewhere you can reach',
    summary:
      'Any button can be reassigned at the console, under every game, which is the fix when one game puts something awkward and will not let you change it.',
    where: 'Settings, Accessibility, Controllers, Custom Button Assignments',
    steps: [
      'Open Settings, then Accessibility.',
      'Choose Controllers, then Custom Button Assignments for the DualSense Wireless Controller.',
      'Turn custom assignments on.',
      'Pick the button you want to change, and choose what it should do instead.',
      'Apply.',
    ],
    points: [
      'It holds for the DualSense Edge and the Access controller as well.',
      'It sits under the game, so a game that locks its own controls is still covered.',
    ],
    verification: 'official',
    sources: ['ps-accessibility'],
  },
  {
    id: 'ps5-screen-reader',
    topic: 'accessibility',
    title: 'Have the console read itself out',
    summary:
      'The screen reader speaks what is on screen and talks you through operating the console. It has shortcuts, which matter more than the setting itself.',
    where: 'Settings, Accessibility, Screen Reader',
    points: [
      'PS button and Triangle together pauses it, and starts it again.',
      'PS button and R1 reads from the beginning.',
      'Speed, voice and volume are all adjustable.',
    ],
    verification: 'official',
    sources: ['ps-accessibility'],
  },

  /* -------------------------------------------------------------- fixing */
  {
    id: 'ps5-safe-mode',
    topic: 'fixing',
    title: 'Safe Mode, least drastic first',
    summary:
      'Safe Mode is a list in rough order of damage, and the mistake is going too far down it. Work from the top and stop at the first thing that helps.',
    where: 'Hold the power button until the second beep',
    steps: [
      'Update System Software. Worth doing by USB if the console has been off a long while, or an update failed.',
      'Restore Default Settings. Puts settings back without removing games, apps, screenshots, video clips or saved data.',
      'Clear System Software Cache, for feature problems or a drop in performance.',
      'Rebuild Database, which scans the drive and indexes it again. This is the one that clears a game icon still sitting on Home after you deleted it.',
      'Reset PS5. Deletes user data and puts the console back to how it came.',
      'Reset PS5 and reinstall system software. PlayStation calls this a last resort, and you need the system software on a USB drive to put it back.',
    ],
    caution:
      'The last two delete your data. Back up first. PlayStation does note that games on an installed M.2 drive survive a system software reinstall.',
    verification: 'official',
    sources: ['ps-safe-mode'],
  },
];

export function tipsForTopic(topic: ConsoleTopic): ConsoleTip[] {
  return CONSOLE_TIPS.filter((t) => t.topic === topic);
}

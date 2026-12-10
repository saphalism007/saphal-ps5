# Changelog

## 0.2.1

Text that stops mid-sentence is text you cannot use while a match is
paused, so this release is about nothing else.

### Fixed

- **Tutorial summaries were cut off even when the card was open.** The
  summary was clamped to two lines whether the card was expanded or not,
  so a tutorial you had deliberately opened still showed half a sentence
  and an ellipsis. No summary in the app runs past 156 characters, so the
  clamp saved nothing. Removed here, in the search results and in the two
  progress lists.
- **The summary had half the screen to wrap in.** The favourite and expand
  buttons sat beside the text and took a fixed width out of every line of
  it, which on a phone left the text in a column barely wider than the
  controller diagram below it. They now sit over the card, and only the
  title row keeps clear of them.
- **Labels truncated rather than wrapped.** A sidebar entry reading
  "Shooting and finis..." helps nobody, and a controller tile that cuts
  off what the button does defeats the point of the tile. Sidebar entries,
  home page section links, saved tutorial titles and controller tiles all
  wrap now.
- **A 320 pixel screen scrolled sideways.** The difficulty filter buttons
  were on one unwrapping row. They wrap, as do the same rows on the skill
  moves, search and quick controls pages.

Checked across all 27 routes at 320, 375, 768 and 1440 pixels with every
collapsible section open: nothing clipped, nothing scrolling sideways.

## 0.2.0

The vault release. The owner's own link library, two new games' worth of
guidance, light mode, an installable app and a version page.

### Added

- **Guide library.** Note 39 of the Saphal Knowledge Universe vault, ported
  into the app and kept in the same shape, plus libraries built out for
  GTA VI, Modern Warfare 4 and the console itself. Search links are searches
  rather than fixed videos, so they stay current through a patch.
- **FC 27: celebrations.** Signature, random, running and the FC 27
  additions, plus how to skip one, which is the useful one when chasing a
  game. The combinations guides disagree on are marked unverified rather
  than guessed at.
- **FC 27: goalkeeping.** Rushing out, moving the keeper yourself, saving
  penalties, catching against punching, and distribution.
- **FC 27: dribbling.** Close control, agile dribbling, shielding, directing
  a first touch and knocking the ball past a defender.
- **FC 27: more shots and set pieces.** Trivela, bicycle kicks and the
  knuckleball free kick.
- **GTA VI: missions, the world and cheats.** The cheats page names every
  reported cheat and what it costs, and prints no sequences: references
  disagree, and a wrong sequence is worse than none.
- **Settings worth changing.** Thirty entries across the console, the screen
  and all three games, each a checkbox, each saying where to find it and why
  it matters.
- **Light mode**, dark mode, and a third choice that follows the system.
- **An app icon**, the same drawing inside the app and on the home screen,
  and a web app manifest so it installs on the MacBook, the iPad, the iPhone
  and the Samsung.
- **A service worker**, so the app opens from cache with no network wait and
  works with no connection at all.
- **A version page**: what is running here against what is published, when
  each was built, and an Update now button for when the automatic update did
  not take.

### Changed

- Routes are split per page, so opening the app loads the dashboard rather
  than every page in it. Vendor code, the tutorial database and the app are
  separate chunks, so an update re-downloads only what changed.
- The style gate no longer bans the word unlock outright. Cheats and
  celebrations are literally unlocked, and only the marketing phrasing is
  out.

## 0.1.0

First working version.

- Interactive DualSense diagram drawn from a geometry table, with every
  input clickable and a sequence player that steps through a move.
- EA Sports FC 27: controller guide across four contexts, attacking,
  passing academy, shooting, defending with a mistakes section, skill moves
  grouped one to five stars, set pieces, eleven tactical topics, six
  formations with pitch diagrams, and a practice centre with drills and four
  learning paths.
- Grand Theft Auto VI: controller guide, on foot, driving, combat and
  escaping the police, with unconfirmed mappings labelled rather than
  guessed.
- Call of Duty Modern Warfare 4: controller guide, aiming and shooting,
  movement, equipment, loadouts and five practice drills, all stated against
  the default PlayStation layout.
- Search across every tutorial, button and drill, answering a question asked
  in plain words.
- Quick controls, a single dense page built for a glance mid match.
- My Setup, with the owner's own photographs and no invented specifications.
- Progress tracker, saved tutorials and a local backup.
- Source register, with every claim labelled official, cross checked,
  carried over or unverified.

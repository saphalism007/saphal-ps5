# Changelog

## 0.5.0

### Added

- **The Modern Warfare 4 campaign, all sixteen missions in order**, each with
  where it is set, from Mayhem in South Korea to Greater Good. It is the same
  checklist the GTA VI story uses, so it ticks off and remembers where you
  are the same way.

### Changed

- **The mission names stay shown once you ask for them.** The choice is kept
  with the rest of your settings and holds across both games and across
  visits. Having to press the button every time is the sort of thing that
  makes a page not worth opening.
- **The GTA VI missions are no longer folded away.** The point of the page is
  to see the run in order, and five folds between you and it meant opening
  all five on every visit.
- Starting the tally again now clears only the game you are looking at.
  Before, it emptied both.

### How the campaign list is sourced

Activision publishes no mission list, so none of it is marked official, and a
test enforces that. It is taken from two specialist references compared line
by line: Game8, updated 20 October 2026, which gives a numbered table, and
GamesAtlas, which gives the same sixteen in the same order and is the only
one of the two to give a location for each. They differ on nothing but
capitals, Out in the Cold against Out In The Cold, and that is recorded on
the entry rather than silently resolved. Neither holds any name back, so none
is hidden, but the page still covers them until asked.

Four more tests: sixteen missions numbered one to sixteen, no id shared with
the GTA VI list, the run opens on Mayhem and ends on Greater Good, and
neither reference may be marked official.

## 0.4.1

### Changed

- **The three optional GTA VI missions now sit in the running order**, at the
  place GamesRadar puts them, rather than off to one side sharing a number
  with the mission before them. Chapter 2 runs 1 to 13 with Thrillbillies at
  11 and Twist Wrist, Smash, Grab at 12. Chapter 3 runs 1 to 27 with Kitty
  Litter Labs at 9. The number against a mission is now simply where it falls
  in the chapter as you play it.
- They keep a one word mark saying they are optional, and the line saying
  which reference lists them. PC Gamer does not list them at all and
  GamesRadar calls them optional, so dropping the mark would state as plain
  story something that neither reference says.
- A chapter now reads its full count, with the optional ones named
  separately: Port Gellhorn, 13 missions, 2 of them optional.

The numbering test was rewritten to match: every chapter must run 1 to N with
the optional missions counted, no gaps and no repeats, and the three optional
ones are pinned to the positions the reference gives them.

## 0.4.0

Four new things: recall practice, a cheat sheet, the console itself, and the
GTA VI story as a checklist.

### Added

- **Test me, in all three games.** The app names a move and asks for the
  input, and you answer before it shows you. Reading a control and
  remembering it with a controller in your hands are not the same thing, and
  this is the only way to find out which is which. Filter by section and by
  difficulty. Getting one right marks it learned, so it counts on the
  progress page rather than only in the round.
- **A cheat sheet, in all three games.** Every control on one page, name and
  input, nothing else. Made for the moment mid match when you cannot
  remember which trigger it was. It prints to plain black on white with the
  app's furniture gone, so it can sit beside the console. Carried over and
  unverified entries keep their marks, because a sheet beside the console is
  exactly where an unchecked control would do damage.
- **The console itself**, as its own section. What an M.2 drive has to be
  before you buy one, what rest mode keeps doing and what each option costs
  in power, why an overnight download still makes you wait in the morning,
  setting game defaults once instead of in every game, remapping a button
  under a game that will not let you, and Safe Mode in order of how much it
  can cost you. All of it from PlayStation's own support pages, with the
  menu paths written the way the console writes them.
- **The GTA VI story, as a checklist.** Five chapters and 91 missions, with
  three more that are optional. Tick them off as you go.

### How the story list is sourced

Rockstar publishes no mission list, so none of it is marked official. It is
taken from two specialist references and compared line by line: PC Gamer,
updated 1 December 2026, and GamesRadar, updated 24 November 2026. They
agree on the five chapters, their settings, and the name and order of every
mission. The only difference is that GamesRadar lists three optional
missions that PC Gamer leaves out, which is the whole of why some counts say
91 and others say 94. Those three are marked optional rather than quietly
folded in. Three mission names are held back as spoilers by both references,
so they are held back here too rather than guessed at.

Mission names stay covered until you ask for them, and the counts and your
own progress work perfectly well while they are covered. The chapter
warnings were reworded so that they name no mission, because a warning is
only useful before you reach it and so has to stay readable while the rest
is hidden.

### Fixed

- The cheat sheet pushed the page sideways on long inputs, because the input
  was held on one line next to the name. It wraps underneath instead.
- Tab titles read Ps5 and Cheatsheet, from a function that only put a
  capital on the front of the address.

Eleven new tests hold the new content to the same promises as the old:
nothing claims a source that is not in the register, nothing claims to be
official without one, a held back name carries no summary and must say why
it is held back, and the mission counts are pinned so the entries and the
app's own prose cannot drift apart.

## 0.3.2

Play worked. You could not tell, which amounts to the same thing.

### Fixed

- **Pressing Play changed nothing on screen for nearly two seconds.** A step
  was held for 1500 milliseconds with a 320 millisecond gap after it, and
  the first step of a sequence is already the one on screen, so Play started
  the timer and then sat there. The button was the only thing that moved,
  from Play to Pause, in small type. The natural response to a button that
  does nothing is to press it again, and the second press paused it. So the
  sequence never appeared to run at all.
- **A step now shows its own timer,** a line sweeping the top of the step
  panel from the instant Play is pressed. The panel takes the accent colour
  while it runs and the word playing sits beside the step number, so there
  are three things moving where there were none.
- **Steps are quicker:** 1100 milliseconds with a 240 millisecond gap, so a
  two step move plays in under three seconds rather than close to four.
- **Pressing Play restarts the step you are on,** rather than joining its
  timer part way through, so the press is always answered immediately.

Measured frame by frame rather than by reading state: the bar runs 0.10,
0.22, 0.34, 0.45, 0.57, 0.68, 0.80, 0.91 of its width, resets, and runs
again for the second step.

## 0.3.1

Play did nothing, and the tutorial cards put everything on the table at
once.

### Fixed

- **Play did nothing on the last step of a sequence.** It set itself
  playing, waited out the step's hold, found there was nowhere to advance
  to and stopped again, so the button changed to Pause and back and the
  controller never moved. Sitting on the last step is the ordinary way to
  end up looking at a sequence, so that was most of the presses. From the
  end it now starts again, and says Play again so you know it will.
- **The transport no longer appears where there is nothing to play.** A
  single input has no steps to walk through, and a row of dead controls
  under it was clutter.
- **A stop was decided inside a state updater,** which React is free to run
  more than once. It is decided outside it now.

### Changed

- **The tutorial detail is in named sections you open.** It used to be laid
  out flat: timing, positioning, when to use it, common mistakes, a match
  example, two tips, what it combines with, the sourcing and the buttons,
  one after another. On a phone that is ten blocks deep, and reaching the
  one you wanted meant scrolling past nine you did not. It is now How to do
  it, When to use it, Common mistakes, Getting better at it and Where this
  comes from, with a count beside the ones that are lists. Only how to do
  it is open to begin with, because that is what you came for.
- **The two things you actually do with a tutorial,** marking it learned
  and saving it, stay out in the open where they were.
- How it is played, and what it is also called, moved up into one quiet
  line under the controller rather than sitting as blocks of their own.

Checked on every move section in all three games, in light and dark, on a
phone and on a desktop. All 44 links in the app were followed: none dead.

## 0.3.0

Getting around. A way back on every page, a search that answers while you
are still typing, and two things that make a long section easier to read.

### Added

- **A back control on every page, naming where it goes.** Installed on a
  phone there is no browser chrome, so there is no back arrow at all. It
  goes to the page above rather than wherever you came from, and says so,
  because a control that reads "FC 27" and sometimes lands somewhere else
  is worse than none. The dashboard has none, having nothing above it.
- **Search answers as you type.** Results appear under the box, grouped
  into tutorials, controls and drills, each with the section it lives in
  and the buttons it needs. No Enter, no waiting, no results page unless
  you want one.
- **The keyboard works it.** Arrow keys walk the results, Enter opens the
  one highlighted, Escape closes it. A slash focuses the box from anywhere,
  and so does Cmd or Ctrl with K.
- **Filters in the box.** Everything, or one game, without leaving what you
  were doing. With nothing typed it offers questions worth asking.
- **A reading line across the top of the window,** filling as you move down
  a section, so you can tell how much is left without looking for it.
- **A way back to the top,** appearing once you are far enough down for it
  to be a nuisance, and staying out of the way until then.

### Changed

- The search box used to take a phrase, wait for Enter and show a page.
  That is a round trip for a question asked while a match is paused.

Checked on all 18 sections at 375 and 1440 pixels: the control is on every
page bar the dashboard, labelled correctly, and nothing scrolls sideways.

## 0.2.4

The app now keeps itself up to date, and the version page reconciles
properly rather than showing two numbers and leaving you to compare them.

### Added

- **Every build records the change it came from.** `version.json` and the
  bundle both carry the commit and its one line message, so a version can
  be matched against a specific edit instead of a number on its own. Both
  sides of the reconciliation show it, which is what makes the version
  quoted in a conversation checkable against the version in your hand.
- **A difference line.** Running here, published there, and the difference
  between them, laid out as a reconciliation. Green when they agree, amber
  when they do not, and it names both versions when they differ.

### Changed

- **Updates arrive by themselves.** The app checks on open, every minute it
  stays open, and every time it comes back to the front, which is the one
  that matters: a release published while the app sat in a pocket is
  already in place by the time it is looked at again. It then applies the
  update itself. Update now remains for forcing it through.
- **It will not interrupt typing.** If a text box has the focus, the update
  waits until it does not, so nothing is pulled away mid sentence on the
  setup page.
- **It will not try the same release twice,** so a `version.json` that
  disagrees with the files beside it cannot start a loop of reloads.

### Fixed

- **The update check was never running on this machine.** It had been
  written inside the service worker registration, which is deliberately
  skipped on localhost, so the periodic check and the on return check
  existed only where they could not be observed. Checking for a release is
  not the same job as registering a worker, and they are now separate.

Tested by building two releases, serving the older one, publishing the
newer underneath it and touching nothing: the app moved from v0.2.3 to
v0.2.4 inside the minute and stayed on the page it was on.

## 0.2.3

The last way a release could blank the screen, closed.

### Fixed

- **A release no longer deletes the files the previous one is still asking
  for.** Pages lets a browser reuse `index.html` for ten minutes, so someone
  who opened the app shortly before a release is holding an index that names
  the old files. Deleting them left that browser asking for a bundle that
  was gone, and when the missing file is the entry bundle no app code runs
  at all, which puts the self healing added in 0.2.2 out of reach. The
  deploy now leaves one generation of files in place, so a stale index still
  finds everything it needs, the app starts, and the version check offers
  the update in the ordinary way. One generation only, so the branch does
  not grow without end.

## 0.2.2

A deploy could leave the app showing a blank page, which is worse than any
bug it was deploying. Fixed three ways.

### Fixed

- **A page you had not opened before a release came up blank.** Each page
  after the first is a separate file named by a hash of its contents, so a
  release renames them and removes the old ones. The worker was serving the
  index it had cached, and that index asks for the old names, so the browser
  requested a file that was gone, the import failed and React rendered
  nothing at all. Found on the live site, on the version page, on a phone.
- **The worker no longer opens stale.** A navigation now gives the network
  1.5 seconds to return a fresh index and falls back to the cached one. The
  app still opens with no connection; it no longer opens with an index that
  points at files the server has deleted.
- **A failed page now recovers itself.** `src/lib/lazy.ts` clears the caches
  and reloads once when a page file will not load, which cures a stale cache
  without the owner knowing anything happened. Once only, because reloading
  on a file that is genuinely missing would loop forever.
- **A failed page no longer takes the app with it.** A boundary around the
  pages shows what went wrong and leaves the menu, search and the rest
  standing, instead of a white screen with no way back.

### Changed

- Each release now caches under a name carrying its version, so a new worker
  starts clean rather than inheriting the last one's files.

Tested by building two releases, loading the first, replacing the files
underneath it and opening a page that was never cached: it recovers onto the
new build and lands on the right page. Tested again with a file genuinely
deleted: one reload, then an honest message, no loop.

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

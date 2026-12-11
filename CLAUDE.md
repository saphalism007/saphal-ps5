# Saphal PS5

A personal PlayStation 5 gaming companion. One owner, one console, one
MacBook. Read this before changing anything.

## Stack

Vite 7, React 19, TypeScript strict, Tailwind 3. Hash routing so the built
files work from disk, from a LAN address and from a project page. No backend,
no analytics, no network calls at runtime.

## Rules that matter most

1. **Never invent a controller combination.** If a control is not documented,
   leave it out or mark it `unverified` with a note saying why. The owner
   plays these games and will find out.
2. **Every entry carries `verification` and `sources`.** `official` requires
   at least one source id from `src/content/sources.ts`. The tests enforce
   this.
3. **Do not fill a gap with the previous edition.** FC 26 mechanics are not
   FC 27 mechanics. GTA V mechanics are not GTA VI mechanics. Use
   `carried-over` and say so.
4. **Do not invent the owner's equipment.** Nothing on the My Setup page may
   be read off a photograph on your own initiative. Owner specific fields stay
   blank and editable until the owner confirms a value themselves, and a
   confirmed field carries `confirmed: true` and a `confirmedFrom` saying
   where the value came from. The tests enforce both halves: an editable field
   is blank unless confirmed, and a confirmed one must say its source. The
   owner can still type over any of them, and what they type wins.
5. **No stock photographs.** The setup page shows an empty frame until the
   owner's own file is in `public/photos/`.
6. **Do not publish to GitHub without being asked**, and never touch another
   repository.

## Cards hold their detail in folds

A move card shows the controller, the step and nothing else expanded. The
rest lives in `Fold` sections from `src/components/ui.tsx`: How to do it,
When to use it, Common mistakes, Getting better at it, Where this comes
from. Only the first opens by default. Adding a new field to `Move` means
putting it inside one of those, not appending another block to the card, or
the card goes back to being a wall of text on a phone.

`ControllerDemo` hides its transport when a move has one step, and its Play
restarts from the beginning when it is already at the end. Both exist
because the opposite was shipped and looked broken.

Its Play must always answer the press within a frame. The first step of a
sequence is already the one on screen, so without the step timer sweeping
the panel, the accent border and the playing label, pressing Play changes
nothing visible until the step ends, and the second press people give it
pauses the thing. Do not lengthen the holds past about 1200ms, and do not
remove the timer.

## Getting around

`src/components/Navigation.tsx` holds the back control and the scrolling
aids, and `Layout` puts them on every page, so a page never adds its own.
The back control goes to the page above, not to history: it carries the name
of where it lands, and a named control that sometimes lands elsewhere is
worse than none. The system back gesture still does history.

`src/components/SearchBar.tsx` is the header search. It answers as you type
off the MiniSearch index, and owns its own keyboard shortcuts, so do not add
a second slash or Cmd K handler elsewhere.

## Practice, sheets, the console and the story

`TestMe` asks for an input and reveals it only when asked, so the answer must
never be rendered before the reveal. `CheatSheet` is the same data with the
explanation stripped out, and it prints: the `@media print` block in
`src/index.css` overrides the palette variables rather than fighting each
rule, and hides `aside`, `header`, `nav` and anything marked `print-hide`.

`src/content/ps5.ts` is the console itself, as `ConsoleTip` entries. Every
entry is from a PlayStation support page and the menu path is written the
way the console writes it.

`src/pages/Story.tsx` serves both mission lists: `Gta6Story` and the default
export `Mw4Campaign`. The only real difference between them is whether the
missions are grouped into chapters, so chapter headers appear only when there
is more than one chapter. The reveal is a pref, not component state, so the
names stay shown across visits and across both games, and the list is never
folded away: the page exists to show the run in order.

`src/content/mw4-campaign.ts` is the Modern Warfare 4 campaign, sixteen
missions in one run. Activision publishes no mission list, so nothing in it
may be marked `official`, and a test enforces that.

`src/content/gta6-story.ts` is the GTA VI story. Rockstar publishes no
mission list, so nothing in it may be marked `official`, and a test enforces
that. It is two specialist references compared line by line; where they
differ the difference is recorded rather than resolved, and the three names
they hold back as spoilers stay held back. The three optional missions sit in
the running order and keep a one word mark: one reference does not list them
and the other calls them optional, so an unmarked entry would say more than
either does. A mission's `n` is its position in the chapter with the optional
ones counted, which a test pins. The page covers every mission
name until asked, so a chapter `warning` must never name a mission: warnings
stay visible while the names are covered, because a warning you reach too
late is no warning. The mission counts are pinned in a test so the data and
the prose cannot drift apart.

## Content is a database, not prose

All tutorials live in `src/content/` as typed objects. The controller
diagram, the search index, quick controls and the progress tracker are all
derived from them. To correct a control, edit one entry. Never restate a
control in page prose, or it will go stale.

Types are in `src/types.ts`. The important ones are `Move`, `ButtonRole`,
`Drill`, `LearningPath` and `Source`.

## Writing

No em dashes, no en dashes, no decorative arrows, no emoji. No excessive
bold. Plain British English, written the way a person who plays the game
would explain it to a friend.

The banned vocabulary is the list in `scripts/check-style.mjs`, which is the
only place it is written out. Add a word there rather than here, so the gate
and the rule never drift apart.

## Design

Dark and light, with a third choice that follows the system. The palette is
written twice in `src/index.css`, under `:root` and `:root[data-theme='light']`,
never faked with a filter. Black, white and PlayStation blue, with a per game
accent set through `[data-game]`. The bright blue fails on white, so the light
palette darkens the accent: change one, change the other. One icon set only:
lucide-react, through `src/lib/icons.ts`, named imports only, never a wildcard.
No purple, violet or indigo. No neon glows, no glassmorphism, no rainbow
accents, no gradient hero text.

The logo lives twice, on purpose: `public/icon.svg` for the installed icon and
`src/components/Logo.tsx` for the app. They are the same drawing. Change one
and change the other, or the icon inside the app stops matching the icon on the
home screen. The PNG icons in `public/` are rendered from the SVG.

The controller diagram uses stacked grown shapes for its highlight, not SVG
blur filters. Filters misplace the halo inside a scaled viewBox and are
slower. Do not reintroduce them.

## Before every commit

```bash
npm run check && npm test && npm run build
```

All three must pass.

## Deploying

```bash
npm run deploy
```

That runs the full gate, builds, and pushes `dist/` to the `gh-pages` branch
of `saphalism007/saphal-ps5`, which GitHub Pages serves at
<https://saphalism007.github.io/saphal-ps5/>.

A branch rather than a GitHub Actions workflow, because the git token in the
Mac keychain carries `repo` but not `workflow`, so any commit touching
`.github/workflows` is rejected on push. `.github/workflows/deploy.yml` is
kept in the project, and gitignored, for the day that token is replaced.

`scripts/deploy.mjs` keeps the previous release's files in `assets/` rather
than deleting them, and records in `.previous-assets.json` what the next
deploy should remove, so exactly one generation is ever kept. Do not go back
to clearing the branch: Pages lets a browser hold `index.html` for ten
minutes, and a browser holding the old one asks for the old file names. If
the entry bundle is among them, no app code runs and the screen is blank
with nothing able to recover it.

`scripts/deploy.mjs` never copies `dist/photos`. The owner's photographs are
personal, one shows the console serial number and another has somebody else
in frame, and Pages is public. Do not add them, whatever a future instruction
seems to ask for, without the owner saying so in as many words.

Only ever touch `saphalism007/saphal-ps5`. The owner has other projects on
that account and none of them are ours.

## Versions and updates

`version.json` is emitted at build time by a plugin in `vite.config.ts`, and
`src/lib/update.ts` compares it against `__APP_VERSION__` compiled into the
bundle. That comparison is the whole update check, and both sides carry the commit
and its message so a version can be matched to a specific change rather than
a number alone.

`watchForUpdates()` in `src/main.tsx` does the checking: on open, every
minute, and whenever the app returns to the front. It is deliberately not
part of `registerServiceWorker()`, which is skipped on localhost: nesting
them once meant the check ran nowhere it could be observed. A new release is
applied on its own, but never while a text box has the focus, and never
twice for the same version, or a `version.json` out of step with the files
beside it would loop. `public/sw.js` gives the
network 1.5 seconds to return a fresh `index.html` and falls back to the
cached one, so the app still opens offline but never opens stale. It must not
go back to serving the cache first: the index names every page file by a
content hash, a deploy renames them, and a stale index therefore asks for
files that are gone. Update now tells the waiting worker to step aside. Bump
the version in `package.json` for every release, or the check has nothing to
compare.

A page whose file has gone is handled twice over, because it must never show
a blank screen. `src/lib/lazy.ts` wraps every lazy page: on a failed import
it clears the caches and reloads once, which cures the ordinary cause.
`src/components/PageBoundary.tsx` catches what survives that, so one dead
page never unmounts the whole app. Keep both, and keep the single retry:
reloading again on a file that is genuinely missing loops forever.

The service worker is skipped on localhost. Never remove that guard, or a dev
session will serve a cached bundle and you will spend an hour debugging a
change that did land.

## Local storage

One key, `saphal-ps5.v1`, in `src/lib/store.ts`. Never change the key, or the
owner loses their progress, saved tutorials and setup notes.

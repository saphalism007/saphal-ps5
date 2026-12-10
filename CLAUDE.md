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
   be read off a photograph. Owner specific fields stay blank and editable.
   The tests enforce this too.
5. **No stock photographs.** The setup page shows an empty frame until the
   owner's own file is in `public/photos/`.
6. **Do not publish to GitHub without being asked**, and never touch another
   repository.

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

Dark only. Black, white and PlayStation blue, with a per game accent set
through `[data-game]` in `src/index.css`. One icon set only: lucide-react.
No purple, violet or indigo. No neon glows, no glassmorphism, no rainbow
accents, no gradient hero text.

The controller diagram uses stacked grown shapes for its highlight, not SVG
blur filters. Filters misplace the halo inside a scaled viewBox and are
slower. Do not reintroduce them.

## Before every commit

```bash
npm run check && npm test && npm run build
```

All three must pass.

## Deploying

GitHub Pages through `.github/workflows/deploy.yml`, the same pattern as the
owner's other projects. The git token in the Mac keychain does not carry the
`workflow` scope, so the workflow file must be added or edited on github.com
rather than pushed.

## Local storage

One key, `saphal-ps5.v1`, in `src/lib/store.ts`. Never change the key, or the
owner loses their progress, saved tutorials and setup notes.

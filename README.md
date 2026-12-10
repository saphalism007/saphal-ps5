# Saphal PS5

A personal PlayStation 5 command centre: controls, tutorials and tactics for
the three games on this console, with every input shown on an interactive
DualSense rather than written out and left there.

Built for one player, one console and one MacBook. Nothing is sent anywhere.

## The three games

| Game | What it covers |
| --- | --- |
| EA Sports FC 27 | The main section. Controller guide, attacking, a passing academy, shooting, defending, skill moves by star rating, set pieces, tactics, six formations and a practice centre. |
| Grand Theft Auto VI | Controller guide, on foot, driving, combat, and escaping the police. |
| Call of Duty: Modern Warfare 4 | Controller guide, aiming and shooting, movement, equipment, loadouts and practice drills. |

## Running it

```bash
npm install
npm run dev
```

The dev server listens on port 5173 and binds to the network, so the same
page opens on a phone or tablet on the same network.

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type check, then build to `dist/` |
| `npm run preview` | Serve the built files |
| `npm run typecheck` | Type check only |
| `npm run check` | Writing and design gate |
| `npm test` | Content integrity and search tests |

Run `npm run check && npm test` before every commit.

## How accuracy is handled

All three games shipped in late 2026 and none of them publishes a complete
controls reference. Rather than state everything with the same confidence,
every tutorial and every per button entry carries a label:

| Label | Means |
| --- | --- |
| Official | Stated by the publisher, in patch notes, a developer blog or an accessibility page. |
| Cross checked | Agreed across several specialist references, never published by the publisher. |
| Carried over | Unchanged from the previous edition as far as anyone has reported, not confirmed for this one. |
| Unverified | Sources disagree, or only one mentions it. Check it in the game. |

Every label links to the source register on the Sources page, which also
lists the topics this app will not state as fact at all, such as money making
in GTA VI.

Controls are never invented. Where a mechanic is not documented, the app says
so instead of filling the gap.

## Where things live

```
src/
  content/           The structured database. Edit a control here and the
    controller.ts    controller diagram, search, quick controls and the
    games.ts         progress tracker all follow.
    sources.ts
    gear.ts          The owner's setup, with no invented specifications.
    fc27/            Ten files, one per section.
    gta6.ts
    mw4.ts
  components/        DualSense diagram, sequence player, move cards, shell.
  pages/             One file per route.
  lib/               Router, local storage, search index, icons.
  tests/             Content integrity and search tests.
public/photos/       Your own photographs go here.
```

A control is corrected in one place: the move or button entry in
`src/content/`, along with its `verification` and `sources`. Nothing in the
interface repeats a control in prose.

## Your photographs

The My Setup page expects your own pictures in `public/photos/`. Until a file
is there it shows an empty frame rather than a stock photograph. See
`public/photos/README.md` for the file names.

## Your data

Progress, saved tutorials, setup notes and equipment fields live in this
browser's local storage under a single key. Nothing leaves the device. The My
Setup page can download a backup and restore one.

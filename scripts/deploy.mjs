#!/usr/bin/env node
/*
  Deploys dist/ to the gh-pages branch.

  Why a branch rather than a GitHub Actions workflow: the git token in the
  Mac keychain carries the `repo` scope but not `workflow`, so a commit that
  touches .github/workflows is rejected on push. Deploying from a branch
  needs no workflow file at all. .github/workflows/deploy.yml is still in the
  project for the day that token is replaced.

  The owner's own photographs are NEVER copied. They are personal, one shows
  the console serial number and another has somebody else in frame, and
  GitHub Pages is public. They stay on the Mac, where the app reads them
  normally.
*/
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORKTREE = '.deploy';
const BRANCH = 'gh-pages';
const NEVER_PUBLISH = ['photos'];

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function quietGit(...args) {
  try {
    return git(...args);
  } catch {
    return null;
  }
}

if (!existsSync('dist/index.html')) {
  console.error('No build found. Run npm run build first.');
  process.exit(1);
}

const version = JSON.parse(execFileSync('node', ['-p', 'JSON.stringify(require("./package.json"))'], { encoding: 'utf8' })).version;

// A fresh worktree every time, so a half finished deploy cannot linger.
rmSync(WORKTREE, { recursive: true, force: true });
quietGit('worktree', 'prune');
quietGit('fetch', 'origin', BRANCH);
if (quietGit('rev-parse', '--verify', `origin/${BRANCH}`)) {
  git('worktree', 'add', '-B', BRANCH, WORKTREE, `origin/${BRANCH}`);
} else {
  git('worktree', 'add', '--detach', WORKTREE);
  execFileSync('git', ['-C', WORKTREE, 'checkout', '--orphan', BRANCH], { stdio: 'inherit' });
  execFileSync('git', ['-C', WORKTREE, 'rm', '-rf', '--quiet', '.'], { stdio: 'ignore' });
}

/*
  Keep the outgoing release's asset files alongside the new ones.

  Pages tells browsers they may reuse index.html for ten minutes. A browser
  holding that copy when a release lands will ask for the file names the old
  index knows, and those names are gone the moment this script deletes them.
  When the missing file is the entry bundle, no app code runs at all, so
  nothing in the app can recover: the screen is simply blank.

  Leaving one generation of assets in place means a stale index still finds
  everything it asks for, the app starts, and the version check offers the
  update in the ordinary way. One generation only, so the branch does not
  grow without end.
*/
const KEEP_ASSETS = 'assets';
const carriedOver = new Set();
if (existsSync(join(WORKTREE, KEEP_ASSETS))) {
  for (const name of readdirSync(join(WORKTREE, KEEP_ASSETS))) carriedOver.add(name);
}
const previous = join(WORKTREE, '.previous-assets.json');
const olderStill = existsSync(previous)
  ? new Set(JSON.parse(readFileSync(previous, 'utf8')))
  : new Set();

// Clear everything except git's own bookkeeping and the assets we are keeping.
for (const name of readdirSync(WORKTREE)) {
  if (name === '.git' || name === KEEP_ASSETS) continue;
  rmSync(join(WORKTREE, name), { recursive: true, force: true });
}
// Of the assets already there, drop the generation before last.
for (const name of olderStill) {
  if (carriedOver.has(name)) {
    rmSync(join(WORKTREE, KEEP_ASSETS, name), { force: true });
    carriedOver.delete(name);
  }
}

let skipped = 0;
for (const name of readdirSync('dist')) {
  if (NEVER_PUBLISH.includes(name)) {
    skipped += 1;
    continue;
  }
  cpSync(join('dist', name), join(WORKTREE, name), { recursive: true });
}

/*
  What the next deploy should remove: the files that were already here before
  this one, minus anything this build re-emitted under the same name.
*/
const shipped = new Set(
  existsSync(join('dist', KEEP_ASSETS)) ? readdirSync(join('dist', KEEP_ASSETS)) : [],
);
writeFileSync(
  join(WORKTREE, '.previous-assets.json'),
  JSON.stringify([...carriedOver].filter((n) => !shipped.has(n)), null, 2),
);

// Tells Pages to serve the files as they are rather than running Jekyll over them.
writeFileSync(join(WORKTREE, '.nojekyll'), '');
mkdirSync(join(WORKTREE, 'photos'), { recursive: true });
writeFileSync(
  join(WORKTREE, 'photos', 'README.md'),
  'The owner’s own photographs are deliberately not published here. The setup page shows an empty frame on this site and the real photographs on the owner’s own machine.\n',
);

execFileSync('git', ['-C', WORKTREE, 'add', '-A'], { stdio: 'inherit' });
const dirty = execFileSync('git', ['-C', WORKTREE, 'status', '--porcelain'], { encoding: 'utf8' }).trim();
if (!dirty) {
  console.log('Nothing changed since the last deploy.');
} else {
  execFileSync('git', ['-C', WORKTREE, 'commit', '-q', '-m', `Deploy v${version}`], { stdio: 'inherit' });
  execFileSync('git', ['-C', WORKTREE, 'push', '-u', 'origin', BRANCH], { stdio: 'inherit' });
  console.log(`Deployed v${version}${skipped > 0 ? `, with ${skipped} private folder left behind` : ''}.`);
}

rmSync(WORKTREE, { recursive: true, force: true });
quietGit('worktree', 'prune');

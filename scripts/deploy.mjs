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
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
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

// Clear everything except git's own bookkeeping.
for (const name of readdirSync(WORKTREE)) {
  if (name === '.git') continue;
  rmSync(join(WORKTREE, name), { recursive: true, force: true });
}

let skipped = 0;
for (const name of readdirSync('dist')) {
  if (NEVER_PUBLISH.includes(name)) {
    skipped += 1;
    continue;
  }
  cpSync(join('dist', name), join(WORKTREE, name), { recursive: true });
}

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

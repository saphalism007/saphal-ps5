/// <reference types="vitest" />
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(readFileSync('./package.json', 'utf8')) as { version: string };
const BUILT_AT = new Date().toISOString();

/*
  The commit this build came from, so a version can be reconciled against a
  specific change rather than a number alone. Quiet if git is not there: a
  build from a plain copy of the folder is still a valid build.
*/
function git(...args: string[]): string {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}
const COMMIT = git('rev-parse', '--short', 'HEAD');
const NOTE = git('log', '-1', '--format=%s');

/*
  Emits version.json beside the app.

  The version panel fetches this with no-store and compares it against the
  version compiled into the running bundle. That is the whole update check:
  if the two disagree, a newer build is on the server.
*/
function versionFile() {
  return {
    name: 'saphal-version-file',
    generateBundle(this: { emitFile: (f: { type: 'asset'; fileName: string; source: string }) => void }) {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify(
          { version: pkg.version, builtAt: BUILT_AT, commit: COMMIT, note: NOTE },
          null,
          2,
        ),
      });
    },
    /*
      The service worker is copied from public/ untouched by the bundler, so
      its cache names would be identical in every release and a new worker
      would inherit the previous one's files. Stamping the release into the
      names means the worker installed by this build starts from nothing and
      drops what the last one kept, which is what its activate step already
      does to caches it does not recognise.
    */
    closeBundle() {
      const sw = 'dist/sw.js';
      if (!existsSync(sw)) return;
      const src = readFileSync(sw, 'utf8');
      writeFileSync(sw, src.replace(/saphal-ps5-v1/g, `saphal-ps5-${pkg.version}`));
    },
  };
}

export default defineConfig({
  // Relative base so the same build runs from disk, from a LAN address and from GitHub Pages.
  base: './',
  plugins: [react(), versionFile()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILT_AT__: JSON.stringify(BUILT_AT),
    __COMMIT__: JSON.stringify(COMMIT),
    __NOTE__: JSON.stringify(NOTE),
  },
  server: { host: true, port: 5173, allowedHosts: ['.local'] },
  preview: { host: true, port: 4173, allowedHosts: ['.local'] },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        /*
          Split the parts that change at different rates. React and the search
          engine barely move between releases, the tutorial database moves
          every time a control is corrected. Separated, an update re-downloads
          only the part that actually changed.
        */
        manualChunks(id: string) {
          if (id.includes('node_modules/react')) return 'vendor-react';
          if (id.includes('node_modules/minisearch')) return 'vendor-search';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('/src/content/')) return 'content';
          return undefined;
        },
      },
    },
  },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});

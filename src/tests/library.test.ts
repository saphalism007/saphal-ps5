import { describe, expect, it } from 'vitest';
import { GTA6_CHEATS, LINK_SECTIONS, SETTING_GROUPS, TOTALS } from '../content';
import { SOURCE_BY_ID } from '../content/sources';
import { FC27_SECTIONS } from '../content/games';
import { ICON_NAMES } from '../lib/icons';

describe('the guide library', () => {
  it('gives every section a unique id', () => {
    const ids = LINK_SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only holds absolute https links', () => {
    for (const section of LINK_SECTIONS) {
      for (const link of section.links) {
        expect(link.url.startsWith('https://'), `${section.id}: ${link.title}`).toBe(true);
        expect(() => new URL(link.url)).not.toThrow();
      }
    }
  });

  it('never repeats a link inside one section', () => {
    for (const section of LINK_SECTIONS) {
      const urls = section.links.map((l) => l.url);
      expect(new Set(urls).size, section.id).toBe(urls.length);
    }
  });

  it('describes every link, so no entry is a bare address', () => {
    for (const section of LINK_SECTIONS) {
      for (const link of section.links) {
        expect(link.title.length, link.url).toBeGreaterThan(2);
        expect(link.what.length, link.url).toBeGreaterThan(8);
      }
    }
  });

  it('marks a search link as always current', () => {
    for (const section of LINK_SECTIONS) {
      for (const link of section.links) {
        if (link.url.includes('youtube.com/results')) expect(link.live, link.title).toBe(true);
      }
    }
  });

  it('covers every game and the console', () => {
    const games = new Set(LINK_SECTIONS.map((s) => s.game));
    expect(games).toContain('fc27');
    expect(games).toContain('gta6');
    expect(games).toContain('mw4');
    expect(games).toContain('ps5');
  });
});

describe('settings advice', () => {
  it('cites only sources that exist', () => {
    for (const group of SETTING_GROUPS) {
      for (const item of group.items) {
        for (const id of item.sources ?? []) {
          expect(SOURCE_BY_ID.has(id), `${item.id} cites ${id}`).toBe(true);
        }
      }
    }
  });

  it('never claims official without a source', () => {
    for (const group of SETTING_GROUPS) {
      for (const item of group.items) {
        if (item.verification === 'official') {
          expect((item.sources ?? []).length, item.id).toBeGreaterThan(0);
        }
      }
    }
  });

  it('gives every entry a place to find it and a reason', () => {
    for (const group of SETTING_GROUPS) {
      for (const item of group.items) {
        expect(item.where.length, item.id).toBeGreaterThan(4);
        expect(item.why.length, item.id).toBeGreaterThan(20);
      }
    }
  });

  it('uses unique ids across every group', () => {
    const ids = SETTING_GROUPS.flatMap((g) => g.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('GTA VI cheats', () => {
  /*
    The rule the owner set: never invent a controller combination. Cheat
    sequences are where that is easiest to break, so this test fails the
    build if a d-pad sequence ever appears in a cheat entry.
  */
  it('names cheats without printing sequences', () => {
    const inputWords = /\b(up|down|left|right|triangle|circle|square|cross|l1|l2|r1|r2)\b/i;
    for (const cheat of GTA6_CHEATS) {
      expect(inputWords.test(cheat.does), `${cheat.id} describes an input`).toBe(false);
      expect(inputWords.test(cheat.name), `${cheat.id} names an input`).toBe(false);
    }
  });

  it('labels every cheat with how well confirmed it is', () => {
    for (const cheat of GTA6_CHEATS) {
      expect(['community', 'unverified', 'carried-over', 'official']).toContain(cheat.status);
      expect(cheat.status, `${cheat.id} claims to be official`).not.toBe('official');
    }
  });
});

describe('icons', () => {
  it('resolves every icon a section names', () => {
    for (const section of [...LINK_SECTIONS, ...FC27_SECTIONS]) {
      expect(ICON_NAMES.has(section.icon), `${section.id} names ${section.icon}`).toBe(true);
    }
  });
});

describe('totals', () => {
  it('counts the library and the settings', () => {
    expect(TOTALS.links).toBe(LINK_SECTIONS.reduce((n, s) => n + s.links.length, 0));
    expect(TOTALS.links).toBeGreaterThan(100);
    expect(TOTALS.settings).toBeGreaterThan(20);
  });
});

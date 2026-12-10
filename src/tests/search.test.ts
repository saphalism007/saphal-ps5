import { describe, expect, it } from 'vitest';
import { search } from '../lib/search';

/*
  The search box is meant to answer a question asked in plain words, so the
  tests ask questions rather than typing keywords.
*/

describe('search', () => {
  it('answers a question about a specific shot', () => {
    const hits = search('How do I perform a finesse shot?');
    expect(hits[0]?.title.toLowerCase()).toContain('finesse');
  });

  it('finds the defending tutorials from a problem rather than a name', () => {
    const hits = search('how do I stop diving in');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.game === 'fc27')).toBe(true);
  });

  it('answers a GTA VI question', () => {
    const hits = search('how do I escape the police');
    expect(hits.some((h) => h.game === 'gta6')).toBe(true);
  });

  it('answers a Call of Duty question', () => {
    const hits = search('control recoil');
    expect(hits.some((h) => h.game === 'mw4')).toBe(true);
  });

  it('filters to one game when asked to', () => {
    const hits = search('shooting', { game: 'mw4' });
    expect(hits.every((h) => h.game === 'mw4')).toBe(true);
  });

  it('returns nothing for an empty query rather than everything', () => {
    expect(search('')).toHaveLength(0);
    expect(search(' ')).toHaveLength(0);
  });

  it('finds a button by name', () => {
    const hits = search('L1', { kind: 'button' });
    expect(hits.length).toBeGreaterThan(0);
  });
});

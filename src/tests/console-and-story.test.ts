import { describe, expect, it } from 'vitest';
import { CONSOLE_TIPS, CONSOLE_TOPICS } from '../content/ps5';
import {
  GTA6_MAIN_COUNT,
  GTA6_OPTIONAL_COUNT,
  GTA6_STORY,
  GTA6_STORY_SOURCES,
} from '../content/gta6-story';
import { SOURCE_BY_ID } from '../content/sources';
import { ICON_NAMES } from '../lib/icons';

/*
  The console pages and the story list are newer than the move database and
  carry the same promises, so they are held to the same tests: nothing claims
  a source that is not in the register, nothing claims to be official without
  one, and the mission counts match what the references actually say rather
  than drifting as entries are edited.
*/

describe('the console pages', () => {
  it('has a unique id for every tip', () => {
    const ids = CONSOLE_TIPS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('files every tip under a topic that exists', () => {
    const topics = new Set(CONSOLE_TOPICS.map((t) => t.id));
    for (const tip of CONSOLE_TIPS) {
      expect(topics.has(tip.topic), `${tip.id} has no topic`).toBe(true);
    }
  });

  it('uses only icons the app can resolve', () => {
    for (const topic of CONSOLE_TOPICS) {
      expect(ICON_NAMES.has(topic.icon), `${topic.id} wants a missing icon`).toBe(true);
    }
  });

  it('backs every official claim with a source in the register', () => {
    for (const tip of CONSOLE_TIPS) {
      if (tip.verification !== 'official') continue;
      expect(tip.sources?.length ?? 0, `${tip.id} claims official with no source`).toBeGreaterThan(0);
      for (const id of tip.sources ?? []) {
        expect(SOURCE_BY_ID.has(id), `${tip.id} cites unknown source ${id}`).toBe(true);
      }
    }
  });

  it('gives every tip something to act on', () => {
    for (const tip of CONSOLE_TIPS) {
      const hasBody = Boolean(tip.steps?.length || tip.points?.length);
      expect(hasBody, `${tip.id} has no steps and no points`).toBe(true);
    }
  });
});

describe('the GTA VI story list', () => {
  it('has five chapters, numbered in order', () => {
    expect(GTA6_STORY.length).toBe(5);
    expect(GTA6_STORY.map((c) => c.n)).toEqual([1, 2, 3, 4, 5]);
  });

  it('has a unique id for every mission', () => {
    const ids = GTA6_STORY.flatMap((c) => c.missions.map((m) => m.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  /*
    The two references agree on 91 main missions. GamesRadar lists three more
    that are optional, which is the whole of why some counts say 94. If either
    number moves, the entries and this app's own prose have drifted apart.
  */
  it('counts 91 main missions and 3 optional ones', () => {
    expect(GTA6_MAIN_COUNT).toBe(91);
    expect(GTA6_OPTIONAL_COUNT).toBe(3);
  });

  it('never presents a held back name as if it were known', () => {
    for (const chapter of GTA6_STORY) {
      for (const m of chapter.missions) {
        if (!m.hidden) continue;
        expect(m.gist, `${m.id} is hidden but carries a summary`).toBeUndefined();
        expect(m.note, `${m.id} is hidden but does not say why`).toBeTruthy();
      }
    }
  });

  it('cites both references, and both are in the register', () => {
    expect(GTA6_STORY_SOURCES.length).toBeGreaterThan(1);
    for (const id of GTA6_STORY_SOURCES) {
      expect(SOURCE_BY_ID.has(id), `unknown source ${id}`).toBe(true);
      /* Rockstar publishes no mission list, so nothing here may claim to be
         official material. */
      expect(SOURCE_BY_ID.get(id)?.kind, `${id} must not be official`).not.toBe('official');
    }
  });

  /*
    The optional missions sit in the running order rather than beside it, so
    the number against a mission is its position in the chapter as you play
    it. That means the sequence must run 1..N with the optional ones counted,
    and no two missions may share a number.
  */
  it('numbers every chapter from one, in order, with no gaps or repeats', () => {
    for (const chapter of GTA6_STORY) {
      const ns = chapter.missions.map((m) => m.n);
      expect(ns, `chapter ${chapter.n} is misnumbered`).toEqual(
        Array.from({ length: ns.length }, (_, i) => i + 1),
      );
    }
  });

  it('keeps the optional ones in the order the reference gives them', () => {
    const optional = GTA6_STORY.flatMap((c) =>
      c.missions.filter((m) => m.optional).map((m) => `${c.n}.${m.n} ${m.title}`),
    );
    expect(optional).toEqual([
      '2.11 Thrillbillies',
      '2.12 Twist Wrist, Smash, Grab',
      '3.9 Kitty Litter Labs',
    ]);
  });
});

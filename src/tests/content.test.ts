import { describe, expect, it } from 'vitest';
import { ALL_BUTTON_ROLES, ALL_DRILLS, ALL_MOVES, MOVE_BY_ID } from '../content';
import { BUTTONS } from '../content/controller';
import { SOURCE_BY_ID } from '../content/sources';
import { CLICKABLE, GEOMETRY } from '../components/dualsense-geometry';
import { FC27_MOVES } from '../content/fc27';
import { GEAR } from '../content/gear';

/*
  These guard the promises the app makes to its owner: that nothing points at
  a tutorial that does not exist, that nothing claims a source that is not in
  the register, and that no setup field invents a specification.
*/

describe('the move database', () => {
  it('has a unique id for every entry', () => {
    const ids = ALL_MOVES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every move at least one step and an input line', () => {
    for (const m of ALL_MOVES) {
      expect(m.steps.length, `${m.id} has no steps`).toBeGreaterThan(0);
      expect(m.inputText.length, `${m.id} has no input text`).toBeGreaterThan(0);
    }
  });

  it('only names buttons the controller actually has', () => {
    for (const m of ALL_MOVES) {
      for (const step of m.steps) {
        for (const b of step.buttons ?? []) {
          expect(BUTTONS[b], `${m.id} names an unknown button`).toBeTruthy();
        }
        if (step.stick) expect(['lstick', 'rstick']).toContain(step.stick.id);
      }
    }
  });

  it('points every source id at a source in the register', () => {
    for (const m of ALL_MOVES) {
      for (const s of m.sources ?? []) {
        expect(SOURCE_BY_ID.get(s), `${m.id} cites an unknown source: ${s}`).toBeTruthy();
      }
    }
    for (const b of ALL_BUTTON_ROLES) {
      for (const s of b.sources ?? []) {
        expect(SOURCE_BY_ID.get(s), `${b.game}/${b.button} cites an unknown source: ${s}`).toBeTruthy();
      }
    }
  });

  it('labels anything that is not from an official source', () => {
    for (const m of ALL_MOVES) {
      expect(['official', 'community', 'carried-over', 'unverified']).toContain(m.verification);
      if (m.verification === 'official') {
        expect(m.sources?.length, `${m.id} is marked official with no source`).toBeGreaterThan(0);
      }
    }
  });

  it('keeps every cross reference pointing at a real move', () => {
    for (const d of ALL_DRILLS) {
      for (const id of d.moveIds ?? []) {
        expect(MOVE_BY_ID.get(id), `${d.id} points at a missing move: ${id}`).toBeTruthy();
      }
    }
    for (const b of ALL_BUTTON_ROLES) {
      for (const c of b.combos ?? []) {
        if (c.moveId) {
          expect(MOVE_BY_ID.get(c.moveId), `${b.game}/${b.button} points at a missing move: ${c.moveId}`).toBeTruthy();
        }
      }
    }
  });

  it('gives FC 27 the largest share of the content', () => {
    expect(FC27_MOVES.length).toBeGreaterThan(ALL_MOVES.length / 2);
  });
});

describe('the controller diagram', () => {
  it('has geometry for every clickable input', () => {
    for (const id of CLICKABLE) {
      expect(GEOMETRY[id], `${id} has no geometry`).toBeTruthy();
    }
  });
});

describe('the setup page', () => {
  it('leaves every owner specific field blank and editable', () => {
    for (const item of GEAR) {
      for (const f of item.fields) {
        if (f.editable && f.confirmed) {
          // The owner confirmed this one, so it may carry a value and must say where it came from.
          expect(f.value.length, `${item.id}.${f.id} is confirmed but empty`).toBeGreaterThan(0);
          expect(f.confirmedFrom, `${item.id}.${f.id} does not say where it came from`).toBeTruthy();
        } else if (f.editable) {
          expect(f.value, `${item.id}.${f.id} pre-fills an owner specific value`).toBe('');
        } else {
          expect(f.value.length, `${item.id}.${f.id} is fixed but empty`).toBeGreaterThan(0);
        }
      }
    }
  });
});

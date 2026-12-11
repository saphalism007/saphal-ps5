import { useCallback, useSyncExternalStore } from 'react';

/*
  Everything the owner creates stays on this device, in localStorage.
  One key holds the whole state so a single read and write keeps it consistent.
  The key must never change, or saved progress and favourites are lost.
*/

const KEY = 'saphal-ps5.v1';

export type Saved = {
  /** Move ids the owner has starred. */
  favourites: string[];
  /** Move ids marked as learned. */
  completed: string[];
  /** Drill ids marked as done. */
  drillsDone: string[];
  /** Free text notes, keyed by gear item id. */
  gearNotes: Record<string, string>;
  /** Owner supplied values for gear fields, keyed by `${itemId}.${fieldId}`. */
  gearFields: Record<string, string>;
  /** Recent search terms, newest first. */
  recentSearches: string[];
  /** Controller settings the owner has told the app about. */
  prefs: Record<string, string>;
  /** Story mission ids the owner has finished. Added after the first release,
      so it is read with a default rather than assumed to be there. */
  storyDone: string[];
};

const EMPTY: Saved = {
  favourites: [],
  completed: [],
  drillsDone: [],
  gearNotes: {},
  gearFields: {},
  recentSearches: [],
  prefs: {},
  storyDone: [],
};

export function read(): Saved {
  return state ?? readStored();
}

function readStored(): Saved {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    return {
      favourites: parsed.favourites ?? [],
      completed: parsed.completed ?? [],
      drillsDone: parsed.drillsDone ?? [],
      gearNotes: parsed.gearNotes ?? {},
      gearFields: parsed.gearFields ?? {},
      recentSearches: parsed.recentSearches ?? [],
      prefs: parsed.prefs ?? {},
      storyDone: parsed.storyDone ?? [],
    };
  } catch {
    // A corrupt value must not take the app down.
    return EMPTY;
  }
}

let state: Saved = readStored();
const listeners = new Set<() => void>();

function commit(next: Saved) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Out of quota or private browsing: the app still works for this session.
  }
  for (const l of listeners) l();
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function useSaved(): Saved {
  return useSyncExternalStore(subscribe, () => state, () => EMPTY);
}

function toggleIn(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export const actions = {
  toggleFavourite(id: string) {
    commit({ ...state, favourites: toggleIn(state.favourites, id) });
  },
  toggleCompleted(id: string) {
    commit({ ...state, completed: toggleIn(state.completed, id) });
  },
  toggleDrill(id: string) {
    commit({ ...state, drillsDone: toggleIn(state.drillsDone, id) });
  },
  toggleStory(id: string) {
    commit({ ...state, storyDone: toggleIn(state.storyDone, id) });
  },
  /** Everything up to and including a mission, for catching up in one go. */
  setStoryUpTo(ids: string[]) {
    commit({ ...state, storyDone: [...new Set([...state.storyDone, ...ids])] });
  },
  /** Clears one story's ids, so clearing GTA VI does not wipe the campaign. */
  clearStory(ids: string[]) {
    const drop = new Set(ids);
    commit({ ...state, storyDone: state.storyDone.filter((id) => !drop.has(id)) });
  },
  setGearNote(itemId: string, text: string) {
    commit({ ...state, gearNotes: { ...state.gearNotes, [itemId]: text } });
  },
  setGearField(itemId: string, fieldId: string, value: string) {
    commit({ ...state, gearFields: { ...state.gearFields, [`${itemId}.${fieldId}`]: value } });
  },
  setPref(key: string, value: string) {
    commit({ ...state, prefs: { ...state.prefs, [key]: value } });
  },
  rememberSearch(term: string) {
    const t = term.trim();
    if (t.length < 2) return;
    const next = [t, ...state.recentSearches.filter((x) => x !== t)].slice(0, 8);
    commit({ ...state, recentSearches: next });
  },
  clearRecentSearches() {
    commit({ ...state, recentSearches: [] });
  },
  resetProgress() {
    commit({ ...state, completed: [], drillsDone: [] });
  },
  /** Everything the owner has saved, for a manual backup. */
  exportAll(): string {
    return JSON.stringify(state, null, 2);
  },
  importAll(json: string): boolean {
    try {
      const parsed = JSON.parse(json) as Partial<Saved>;
      if (typeof parsed !== 'object' || parsed === null) return false;
      commit({ ...EMPTY, ...parsed });
      return true;
    } catch {
      return false;
    }
  },
};

/** Convenience hook for a single toggle, memoised so lists stay cheap. */
export function useToggle(kind: 'favourites' | 'completed' | 'drillsDone', id: string) {
  const saved = useSaved();
  const on = saved[kind].includes(id);
  const toggle = useCallback(() => {
    if (kind === 'favourites') actions.toggleFavourite(id);
    else if (kind === 'completed') actions.toggleCompleted(id);
    else actions.toggleDrill(id);
  }, [kind, id]);
  return [on, toggle] as const;
}

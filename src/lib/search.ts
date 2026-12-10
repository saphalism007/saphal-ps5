import MiniSearch from 'minisearch';
import type { ButtonRole, Drill, GameId, Move } from '../types';
import { ALL_BUTTON_ROLES, ALL_DRILLS, ALL_MOVES } from '../content';
import { buttonsText } from '../content/controller';

export type HitKind = 'move' | 'button' | 'drill';

export type Hit = {
  id: string;
  kind: HitKind;
  game: GameId;
  title: string;
  blurb: string;
  input: string;
  section: string;
  href: string;
  score: number;
};

type Doc = {
  id: string;
  kind: HitKind;
  game: GameId;
  title: string;
  alt: string;
  body: string;
  input: string;
  section: string;
  href: string;
};

function moveHref(m: Move): string {
  if (m.game === 'fc27') return `#/fc27/${m.section}?move=${m.id}`;
  return `#/${m.game}/${m.section}?move=${m.id}`;
}

function sectionLabel(id: string): string {
  const map: Record<string, string> = {
    attacking: 'Attacking', passing: 'Passing', shooting: 'Shooting', defending: 'Defending',
    skills: 'Skill moves', setpieces: 'Set pieces', onfoot: 'On foot', combat: 'Combat',
    driving: 'Driving', police: 'Police', movement: 'Movement', equipment: 'Equipment',
    loadouts: 'Loadouts',
  };
  return map[id] ?? id;
}

function moveDoc(m: Move): Doc {
  const body = [
    m.summary, m.timing, m.positioning, m.example, m.beginner, m.advanced, m.note,
    ...(m.whenToUse ?? []), ...(m.mistakes ?? []), ...(m.tags ?? []),
    ...m.steps.map((s) => `${s.label} ${s.detail ?? ''}`),
  ].filter(Boolean).join(' ');
  return {
    id: m.id, kind: 'move', game: m.game, title: m.title,
    alt: (m.aka ?? []).join(' '), body, input: m.inputText,
    section: sectionLabel(m.section), href: moveHref(m),
  };
}

function buttonDoc(b: ButtonRole, i: number): Doc {
  const label = buttonsText([b.button]);
  const body = [
    b.what, b.how, b.beginner, b.advanced, b.note,
    ...(b.examples ?? []),
    ...(b.combos ?? []).map((c) => `${buttonsText([b.button, ...c.with])} ${c.does}`),
  ].filter(Boolean).join(' ');
  return {
    id: `btn-${b.game}-${b.context}-${b.button}-${i}`, kind: 'button', game: b.game,
    title: `${label}: ${b.role}`, alt: `${label} ${b.context}`, body,
    input: label, section: 'Controller',
    href: `#/${b.game}/controller?button=${b.button}&context=${b.context}`,
  };
}

function drillDoc(d: Drill): Doc {
  return {
    id: d.id, kind: 'drill', game: d.game, title: d.title,
    alt: `drill practice exercise ${d.kind}`,
    body: [d.goal, d.where, d.target, ...d.steps].join(' '),
    input: `${d.minutes} minutes`, section: 'Practice',
    href: d.game === 'fc27' ? `#/fc27/training?drill=${d.id}` : `#/${d.game}/loadouts?drill=${d.id}`,
  };
}

const DOCS: Doc[] = [
  ...ALL_MOVES.map(moveDoc),
  ...ALL_BUTTON_ROLES.map(buttonDoc),
  ...ALL_DRILLS.map(drillDoc),
];

const DOC_BY_ID = new Map(DOCS.map((d) => [d.id, d]));

/* Words that carry no meaning in a question about controls. */
const STOP = new Set([
  'how', 'do', 'i', 'the', 'a', 'an', 'to', 'in', 'on', 'at', 'is', 'it', 'what', 'when',
  'does', 'can', 'my', 'me', 'you', 'for', 'of', 'and', 'with', 'best', 'way', 'should',
  'perform', 'use', 'using',
]);

const index = new MiniSearch<Doc>({
  fields: ['title', 'alt', 'input', 'body'],
  storeFields: ['id'],
  searchOptions: {
    boost: { title: 6, alt: 4, input: 3, body: 1 },
    prefix: true,
    fuzzy: 0.2,
  },
  processTerm: (term) => {
    const t = term.toLowerCase();
    return STOP.has(t) || t.length < 2 ? null : t;
  },
});
index.addAll(DOCS);

export type SearchOptions = { game?: GameId | 'all'; kind?: HitKind | 'all'; limit?: number };

export function search(query: string, opts: SearchOptions = {}): Hit[] {
  const q = query.trim();
  if (q.length < 2) return [];
  const limit = opts.limit ?? 40;
  const results = index.search(q);
  const hits: Hit[] = [];
  for (const r of results) {
    const doc = DOC_BY_ID.get(String(r.id));
    if (!doc) continue;
    if (opts.game && opts.game !== 'all' && doc.game !== opts.game) continue;
    if (opts.kind && opts.kind !== 'all' && doc.kind !== opts.kind) continue;
    hits.push({
      id: doc.id, kind: doc.kind, game: doc.game, title: doc.title,
      blurb: doc.body.slice(0, 180), input: doc.input, section: doc.section,
      href: doc.href, score: r.score,
    });
    if (hits.length >= limit) break;
  }
  return hits;
}

/** Example questions shown on the empty search page. */
export const EXAMPLE_QUESTIONS: string[] = [
  'How do I perform a finesse shot?',
  'What is the difference between a through ball and a lobbed through ball?',
  'How do I do a McGeady spin?',
  'How do I stop getting beaten by pace?',
  'How do I escape the police in GTA VI?',
  'How do I control recoil in Modern Warfare?',
  'What does L1 do when attacking?',
  'How do I take a short corner?',
  'Five star skill moves',
  'How do I defend without diving in?',
];

export function countsByGame(): Record<string, number> {
  const out: Record<string, number> = {};
  for (const d of DOCS) out[d.game] = (out[d.game] ?? 0) + 1;
  return out;
}

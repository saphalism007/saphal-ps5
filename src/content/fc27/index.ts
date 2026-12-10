import type { Drill, LearningPath, Move } from '../../types';
import { ATTACKING } from './attacking';
import { CELEBRATIONS } from './celebrations';
import { DEFENDING, DEFENDING_MISTAKES } from './defending';
import { DRIBBLING } from './dribbling';
import { GOALKEEPING } from './goalkeeping';
import { PASSING } from './passing';
import { SET_PIECES } from './setpieces';
import { SHOOTING } from './shooting';
import { MISSING_MOVES, SKILLS, skillsByStar } from './skills';
import { DRILLS, PATHS } from './training';
import { FC27_BUTTONS, FC27_CONTEXTS } from './buttons';
import { FORMATIONS, TACTIC_TOPICS } from './tactics';

export {
  ATTACKING, PASSING, SHOOTING, DEFENDING, SKILLS, SET_PIECES,
  DRIBBLING, GOALKEEPING, CELEBRATIONS,
  DEFENDING_MISTAKES, MISSING_MOVES, skillsByStar,
  FC27_BUTTONS, FC27_CONTEXTS, FORMATIONS, TACTIC_TOPICS,
  DRILLS as FC27_DRILLS, PATHS as FC27_PATHS,
};

/** Every FC 27 tutorial, in section order. */
export const FC27_MOVES: Move[] = [
  ...ATTACKING, ...PASSING, ...DRIBBLING, ...SHOOTING, ...DEFENDING,
  ...GOALKEEPING, ...SKILLS, ...SET_PIECES, ...CELEBRATIONS,
];

/** Moves grouped by the section id used in routing. */
export const FC27_BY_SECTION: Record<string, Move[]> = {
  attacking: ATTACKING,
  passing: PASSING,
  dribbling: DRIBBLING,
  shooting: SHOOTING,
  defending: DEFENDING,
  goalkeeping: GOALKEEPING,
  skills: SKILLS,
  setpieces: SET_PIECES,
  celebrations: CELEBRATIONS,
};

export const FC27_DRILL_LIST: Drill[] = DRILLS;
export const FC27_PATH_LIST: LearningPath[] = PATHS;

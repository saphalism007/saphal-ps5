import type { ButtonId, ButtonSpec, Direction } from '../types';

/*
  The DualSense itself: what each input is as a piece of hardware.
  What each one DOES lives per game in src/content/<game>/buttons.ts,
  because the same button means different things in different games and
  in different contexts within one game.
*/

export const BUTTONS: Record<ButtonId, ButtonSpec> = {
  cross: { id: 'cross', name: 'Cross', short: 'X', group: 'face', hardware: 'Lower face button. The confirm button in PlayStation menus.' },
  circle: { id: 'circle', name: 'Circle', short: 'O', group: 'face', hardware: 'Right face button. The back or cancel button in PlayStation menus.' },
  square: { id: 'square', name: 'Square', short: '[]', group: 'face', hardware: 'Left face button.' },
  triangle: { id: 'triangle', name: 'Triangle', short: '/\\', group: 'face', hardware: 'Upper face button.' },
  l1: { id: 'l1', name: 'L1', short: 'L1', group: 'shoulder', hardware: 'Left shoulder bumper. A digital button: on or off, no pressure reading.' },
  r1: { id: 'r1', name: 'R1', short: 'R1', group: 'shoulder', hardware: 'Right shoulder bumper. A digital button: on or off, no pressure reading.' },
  l2: { id: 'l2', name: 'L2', short: 'L2', group: 'trigger', hardware: 'Left adaptive trigger. Reads how far it is pulled, and can push back when a game asks it to.' },
  r2: { id: 'r2', name: 'R2', short: 'R2', group: 'trigger', hardware: 'Right adaptive trigger. Reads how far it is pulled, and can push back when a game asks it to.' },
  lstick: { id: 'lstick', name: 'Left stick', short: 'LS', group: 'stick', hardware: 'Left analogue stick. Reports direction and how far it is pushed.' },
  rstick: { id: 'rstick', name: 'Right stick', short: 'RS', group: 'stick', hardware: 'Right analogue stick. Reports direction and how far it is pushed.' },
  l3: { id: 'l3', name: 'L3', short: 'L3', group: 'stick', hardware: 'Pressing the left stick straight down as a button. Separate from moving it.' },
  r3: { id: 'r3', name: 'R3', short: 'R3', group: 'stick', hardware: 'Pressing the right stick straight down as a button. Separate from moving it.' },
  'dpad-up': { id: 'dpad-up', name: 'D-pad up', short: 'Up', group: 'dpad', hardware: 'Upper arrow of the directional pad.' },
  'dpad-down': { id: 'dpad-down', name: 'D-pad down', short: 'Down', group: 'dpad', hardware: 'Lower arrow of the directional pad.' },
  'dpad-left': { id: 'dpad-left', name: 'D-pad left', short: 'Left', group: 'dpad', hardware: 'Left arrow of the directional pad.' },
  'dpad-right': { id: 'dpad-right', name: 'D-pad right', short: 'Right', group: 'dpad', hardware: 'Right arrow of the directional pad.' },
  options: { id: 'options', name: 'Options', short: 'OPT', group: 'system', hardware: 'Small button to the right of the touchpad. Opens pause and in game menus.' },
  create: { id: 'create', name: 'Create', short: 'CRT', group: 'system', hardware: 'Small button to the left of the touchpad. Screenshots, clips and broadcasts.' },
  touchpad: { id: 'touchpad', name: 'Touchpad', short: 'PAD', group: 'system', hardware: 'The large flat panel in the middle. It senses touch and swipes, and clicks as a button.' },
  ps: { id: 'ps', name: 'PS button', short: 'PS', group: 'system', hardware: 'Opens the PlayStation control centre. Not used for gameplay.' },
  mute: { id: 'mute', name: 'Mute', short: 'MIC', group: 'system', hardware: 'Mutes the built in microphone. Not used for gameplay.' },
};

/** Order used by the controller guide lists. */
export const BUTTON_ORDER: ButtonId[] = [
  'cross', 'circle', 'square', 'triangle',
  'l1', 'r1', 'l2', 'r2',
  'lstick', 'rstick', 'l3', 'r3',
  'dpad-up', 'dpad-down', 'dpad-left', 'dpad-right',
  'options', 'create', 'touchpad',
];

/** The glyph drawn on each face button. */
export const FACE_GLYPH: Record<'cross' | 'circle' | 'square' | 'triangle', string> = {
  cross: 'cross',
  circle: 'circle',
  square: 'square',
  triangle: 'triangle',
};

/* ------------------------------------------------------------- directions */

export const DIRECTION_ANGLE: Record<Direction, number | null> = {
  up: -90,
  'up-right': -45,
  right: 0,
  'down-right': 45,
  down: 90,
  'down-left': 135,
  left: 180,
  'up-left': -135,
  neutral: null,
};

export const DIRECTION_LABEL: Record<Direction, string> = {
  up: 'Up',
  'up-right': 'Up and right',
  right: 'Right',
  'down-right': 'Down and right',
  down: 'Down',
  'down-left': 'Down and left',
  left: 'Left',
  'up-left': 'Up and left',
  neutral: 'Centre',
};

/** Unit vector for a direction, with y pointing down as screen coordinates do. */
export function directionVector(dir: Direction): { x: number; y: number } {
  const angle = DIRECTION_ANGLE[dir];
  if (angle === null) return { x: 0, y: 0 };
  const rad = (angle * Math.PI) / 180;
  return { x: Math.cos(rad), y: Math.sin(rad) };
}

/** Writes a step's buttons the way a guide would: 'L1 + Circle'. */
export function buttonsText(ids: ButtonId[]): string {
  return ids.map((id) => BUTTONS[id].name).join(' + ');
}

import type { ButtonId } from '../types';

/*
  Geometry for the DualSense drawing, in the SVG's own 1000 x 720 space.

  Proportions follow the real controller: about 160 mm across the top and
  106 mm from the top edge to the bottom of the grips, which at this scale
  is 760 units wide by 530 tall. Hit areas, highlight shapes and labels are
  all derived from this one table, so picture and clickable regions cannot drift.
*/

export const VIEW = { w: 1000, h: 720 } as const;

/** Outline of the controller body. Right half, then mirrored back to centre. */
export const BODY_PATH = [
  'M 500 150',
  'C 606 150 702 155 764 165',
  'C 820 175 856 192 871 214',
  'C 885 236 887 262 885 292',
  'C 883 334 879 376 879 412',
  'C 879 440 887 480 891 528',
  'C 894 566 885 601 863 621',
  'C 843 639 815 645 793 637',
  'C 769 629 753 607 743 575',
  'C 733 541 719 509 701 493',
  'C 679 473 594 462 500 462',
  'C 406 462 321 473 299 493',
  'C 281 509 267 541 257 575',
  'C 247 607 231 629 207 637',
  'C 185 645 157 639 137 621',
  'C 115 601 106 566 109 528',
  'C 113 480 121 440 121 412',
  'C 121 376 117 334 115 292',
  'C 113 262 115 236 129 214',
  'C 144 192 180 175 236 165',
  'C 298 155 394 150 500 150',
  'Z',
].join(' ');

/** The slightly darker inner faceplate the controls sit on. */
export const FACEPLATE_PATH = [
  'M 500 172',
  'C 596 172 684 177 740 186',
  'C 789 194 822 208 835 227',
  'C 847 246 847 269 845 295',
  'C 843 332 840 370 840 404',
  'C 840 432 847 470 851 512',
  'C 854 546 846 575 827 592',
  'C 810 607 786 611 767 604',
  'C 747 597 734 578 726 550',
  'C 718 522 705 498 689 485',
  'C 666 467 592 458 500 458',
  'C 408 458 334 467 311 485',
  'C 295 498 282 522 274 550',
  'C 266 578 253 597 233 604',
  'C 214 611 190 607 173 592',
  'C 154 575 146 546 149 512',
  'C 153 470 160 432 160 404',
  'C 160 370 157 332 155 295',
  'C 153 269 153 246 165 227',
  'C 178 208 211 194 260 186',
  'C 316 177 404 172 500 172',
  'Z',
].join(' ');

export const TOUCHPAD = { x: 380, y: 194, w: 240, h: 112, rx: 14 } as const;

/** The light bar runs down each side of the touchpad. */
export const LIGHTBAR = [
  { x: 369, y: 202, w: 6.5, h: 96, rx: 3.25 },
  { x: 624.5, y: 202, w: 6.5, h: 96, rx: 3.25 },
] as const;

export const DPAD = { cx: 252, cy: 280, arm: 40, pad: 15 } as const;
export const FACE = { cx: 748, cy: 280, spread: 45, r: 23 } as const;
export const STICK_L = { cx: 370, cy: 390, wellR: 51, capR: 38 } as const;
export const STICK_R = { cx: 630, cy: 390, wellR: 51, capR: 38 } as const;

export type Shape =
  | { kind: 'rect'; x: number; y: number; w: number; h: number; rx: number }
  | { kind: 'circle'; cx: number; cy: number; r: number }
  | { kind: 'path'; d: string; cx: number; cy: number };

export type ButtonGeometry = {
  id: ButtonId;
  shape: Shape;
  /** Where a leader line or tooltip should point. */
  anchor: { x: number; y: number };
  side: 'left' | 'right' | 'centre';
};

const dpadArm = (dx: number, dy: number): Shape => ({
  kind: 'rect',
  x: DPAD.cx + dx * DPAD.arm - (dx === 0 ? DPAD.pad : DPAD.arm * 0.6),
  y: DPAD.cy + dy * DPAD.arm - (dy === 0 ? DPAD.pad : DPAD.arm * 0.6),
  w: dx === 0 ? DPAD.pad * 2 : DPAD.arm * 1.2,
  h: dy === 0 ? DPAD.pad * 2 : DPAD.arm * 1.2,
  rx: 6,
});

export const GEOMETRY: Record<ButtonId, ButtonGeometry> = {
  /* Face buttons, as a diamond. */
  triangle: {
    id: 'triangle',
    shape: { kind: 'circle', cx: FACE.cx, cy: FACE.cy - FACE.spread, r: FACE.r },
    anchor: { x: FACE.cx, y: FACE.cy - FACE.spread },
    side: 'right',
  },
  circle: {
    id: 'circle',
    shape: { kind: 'circle', cx: FACE.cx + FACE.spread, cy: FACE.cy, r: FACE.r },
    anchor: { x: FACE.cx + FACE.spread, y: FACE.cy },
    side: 'right',
  },
  cross: {
    id: 'cross',
    shape: { kind: 'circle', cx: FACE.cx, cy: FACE.cy + FACE.spread, r: FACE.r },
    anchor: { x: FACE.cx, y: FACE.cy + FACE.spread },
    side: 'right',
  },
  square: {
    id: 'square',
    shape: { kind: 'circle', cx: FACE.cx - FACE.spread, cy: FACE.cy, r: FACE.r },
    anchor: { x: FACE.cx - FACE.spread, y: FACE.cy },
    side: 'right',
  },

  /* Shoulders tuck behind the top edge; triggers sit above them. */
  l1: { id: 'l1', shape: { kind: 'rect', x: 184, y: 110, w: 124, h: 48, rx: 17 }, anchor: { x: 246, y: 128 }, side: 'left' },
  r1: { id: 'r1', shape: { kind: 'rect', x: 692, y: 110, w: 124, h: 48, rx: 17 }, anchor: { x: 754, y: 128 }, side: 'right' },
  l2: { id: 'l2', shape: { kind: 'rect', x: 196, y: 48, w: 100, h: 68, rx: 21 }, anchor: { x: 246, y: 76 }, side: 'left' },
  r2: { id: 'r2', shape: { kind: 'rect', x: 704, y: 48, w: 100, h: 68, rx: 21 }, anchor: { x: 754, y: 76 }, side: 'right' },

  /* Sticks. Movement and click are separate inputs on the same hardware. */
  lstick: { id: 'lstick', shape: { kind: 'circle', cx: STICK_L.cx, cy: STICK_L.cy, r: STICK_L.capR }, anchor: { x: STICK_L.cx, y: STICK_L.cy }, side: 'left' },
  rstick: { id: 'rstick', shape: { kind: 'circle', cx: STICK_R.cx, cy: STICK_R.cy, r: STICK_R.capR }, anchor: { x: STICK_R.cx, y: STICK_R.cy }, side: 'right' },
  l3: { id: 'l3', shape: { kind: 'circle', cx: STICK_L.cx, cy: STICK_L.cy, r: 19 }, anchor: { x: STICK_L.cx, y: STICK_L.cy }, side: 'left' },
  r3: { id: 'r3', shape: { kind: 'circle', cx: STICK_R.cx, cy: STICK_R.cy, r: 19 }, anchor: { x: STICK_R.cx, y: STICK_R.cy }, side: 'right' },

  /* Directional pad. */
  'dpad-up': { id: 'dpad-up', shape: dpadArm(0, -1), anchor: { x: DPAD.cx, y: DPAD.cy - DPAD.arm }, side: 'left' },
  'dpad-down': { id: 'dpad-down', shape: dpadArm(0, 1), anchor: { x: DPAD.cx, y: DPAD.cy + DPAD.arm }, side: 'left' },
  'dpad-left': { id: 'dpad-left', shape: dpadArm(-1, 0), anchor: { x: DPAD.cx - DPAD.arm, y: DPAD.cy }, side: 'left' },
  'dpad-right': { id: 'dpad-right', shape: dpadArm(1, 0), anchor: { x: DPAD.cx + DPAD.arm, y: DPAD.cy }, side: 'left' },

  /* Centre cluster. */
  touchpad: { id: 'touchpad', shape: { kind: 'rect', ...TOUCHPAD }, anchor: { x: 500, y: 268 }, side: 'centre' },
  create: { id: 'create', shape: { kind: 'rect', x: 332, y: 178, w: 26, h: 18.5, rx: 6 }, anchor: { x: 345, y: 187 }, side: 'left' },
  options: { id: 'options', shape: { kind: 'rect', x: 642, y: 178, w: 26, h: 18.5, rx: 6 }, anchor: { x: 655, y: 187 }, side: 'right' },
  ps: { id: 'ps', shape: { kind: 'circle', cx: 500, cy: 366, r: 15 }, anchor: { x: 500, y: 366 }, side: 'centre' },
  mute: { id: 'mute', shape: { kind: 'circle', cx: 500, cy: 418, r: 12 }, anchor: { x: 500, y: 418 }, side: 'centre' },
};

/** Inputs the controller guide lets you click, in the order the eye scans them. */
export const CLICKABLE: ButtonId[] = [
  'l2', 'l1', 'r1', 'r2',
  'triangle', 'circle', 'cross', 'square',
  'dpad-up', 'dpad-right', 'dpad-down', 'dpad-left',
  'lstick', 'rstick', 'l3', 'r3',
  'create', 'options', 'touchpad',
];

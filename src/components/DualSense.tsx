import { useId } from 'react';
import type { ButtonId, Direction, StickFrame } from '../types';
import { BUTTONS, directionVector } from '../content/controller';
import {
  BODY_PATH,
  CLICKABLE,
  DPAD,
  FACE,
  FACEPLATE_PATH,
  GEOMETRY,
  LIGHTBAR,
  STICK_L,
  STICK_R,
  TOUCHPAD,
  VIEW,
  type Shape,
} from './dualsense-geometry';

export type StickState = { dirs: Direction[]; frame?: StickFrame };

type Props = {
  /** Inputs to light up. */
  active?: ButtonId[];
  /** Stick movement to show, with an optional trail through several directions. */
  sticks?: Partial<Record<'lstick' | 'rstick', StickState>>;
  /** Makes every input clickable and reachable from the keyboard. */
  interactive?: boolean;
  selected?: ButtonId | null;
  onSelect?: (id: ButtonId) => void;
  /** Softly pulses the lit inputs, for a held button. */
  pulse?: boolean;
  className?: string;
  /** Accessible description of what the controller is showing. */
  caption?: string;
  /**
   * Zooms the view in on one input, for the close-up the controller guide
   * shows beside the full front view. The drawing is unchanged: only the
   * viewBox narrows, so the close-up can never disagree with the front view.
   */
  zoomOn?: ButtonId | null;
  /** How much of the controller the close-up keeps around the input. */
  zoomPadding?: number;
};

/** A viewBox that frames one input, clamped to stay inside the drawing. */
function zoomBox(id: ButtonId, pad: number): string {
  const { anchor } = GEOMETRY[id];
  const w = Math.min(VIEW.w, pad * 2);
  const h = Math.min(VIEW.h, (pad * 2 * VIEW.h) / VIEW.w);
  const x = Math.max(0, Math.min(VIEW.w - w, anchor.x - w / 2));
  const y = Math.max(0, Math.min(VIEW.h - h, anchor.y - h / 2));
  return `${x} ${y} ${w} ${h}`;
}

/* --------------------------------------------------------------- primitives */

type ShapeProps = {
  shape: Shape;
  /** Grows the shape outwards, used to draw the glow rings. */
  grow?: number;
} & Record<string, unknown>;

function ShapeEl({ shape, grow = 0, ...rest }: ShapeProps) {
  if (shape.kind === 'circle') {
    return <circle cx={shape.cx} cy={shape.cy} r={shape.r + grow} {...rest} />;
  }
  if (shape.kind === 'rect') {
    return (
      <rect
        x={shape.x - grow}
        y={shape.y - grow}
        width={shape.w + grow * 2}
        height={shape.h + grow * 2}
        rx={shape.rx + grow * 0.6}
        {...rest}
      />
    );
  }
  return <path d={shape.d} {...rest} />;
}

/**
 * The lit state, drawn as stacked rings rather than an SVG blur filter.
 * Filters are slow and, inside a scaled viewBox, place the halo unreliably.
 */
function Halo({ shape, pulse }: { shape: Shape; pulse?: boolean }) {
  return (
    <g className={pulse ? 'animate-press' : undefined} style={{ transformOrigin: 'center' }}>
      <ShapeEl shape={shape} grow={16} fill="rgb(var(--accent) / 0.1)" />
      <ShapeEl shape={shape} grow={9} fill="rgb(var(--accent) / 0.17)" />
      <ShapeEl shape={shape} grow={4} fill="rgb(var(--accent) / 0.3)" />
    </g>
  );
}

/* --------------------------------------------------------- face button glyph */

function FaceGlyph({ id, cx, cy, lit }: { id: ButtonId; cx: number; cy: number; lit: boolean }) {
  const stroke = lit ? '#ffffff' : 'rgb(var(--ink) / 0.7)';
  const sw = lit ? 3 : 2.5;
  const s = 9;
  if (id === 'cross') {
    return (
      <g stroke={stroke} strokeWidth={sw} strokeLinecap="round" fill="none">
        <line x1={cx - s} y1={cy - s} x2={cx + s} y2={cy + s} />
        <line x1={cx + s} y1={cy - s} x2={cx - s} y2={cy + s} />
      </g>
    );
  }
  if (id === 'circle') {
    return <circle cx={cx} cy={cy} r={s} fill="none" stroke={stroke} strokeWidth={sw} />;
  }
  if (id === 'square') {
    return (
      <rect x={cx - s} y={cy - s} width={s * 2} height={s * 2} rx={1.5} fill="none" stroke={stroke} strokeWidth={sw} />
    );
  }
  // Triangle, sitting a little low so it reads as optically centred.
  const h = s * 1.06;
  return (
    <path
      d={`M ${cx} ${cy - h} L ${cx + s * 1.08} ${cy + h * 0.76} L ${cx - s * 1.08} ${cy + h * 0.76} Z`}
      fill="none"
      stroke={stroke}
      strokeWidth={sw}
      strokeLinejoin="round"
    />
  );
}

/* --------------------------------------------------------------- d-pad arrow */

function DpadArrow({ dx, dy, lit }: { dx: number; dy: number; lit: boolean }) {
  const cx = DPAD.cx + dx * DPAD.arm * 0.95;
  const cy = DPAD.cy + dy * DPAD.arm * 0.95;
  const fill = lit ? '#ffffff' : 'rgb(var(--ink) / 0.5)';
  const a = 6.5;
  const tip = { x: cx + dx * a, y: cy + dy * a };
  const l = { x: cx - dx * a * 0.5 + dy * a * 0.82, y: cy - dy * a * 0.5 - dx * a * 0.82 };
  const r = { x: cx - dx * a * 0.5 - dy * a * 0.82, y: cy - dy * a * 0.5 + dx * a * 0.82 };
  return <path d={`M ${tip.x} ${tip.y} L ${l.x} ${l.y} L ${r.x} ${r.y} Z`} fill={fill} />;
}

/* -------------------------------------------------------------------- sticks */

function Stick({
  well,
  state,
  lit,
  clickLit,
}: {
  well: { cx: number; cy: number; wellR: number; capR: number };
  state?: StickState;
  lit: boolean;
  clickLit: boolean;
}) {
  const dirs = (state?.dirs ?? []).filter((d) => d !== 'neutral');
  const last = dirs.length > 0 ? dirs[dirs.length - 1] : undefined;
  const v = last ? directionVector(last) : { x: 0, y: 0 };
  const travel = well.wellR * 0.32;
  const reach = well.wellR * 1.5;

  // A dashed trail through every direction in the sequence, for skill moves.
  const trail =
    dirs.length > 1
      ? dirs
          .map((d) => {
            const dv = directionVector(d);
            return `${(well.cx + dv.x * reach).toFixed(1)} ${(well.cy + dv.y * reach).toFixed(1)}`;
          })
          .join(' L ')
      : null;

  return (
    <g>
      <circle cx={well.cx} cy={well.cy} r={well.wellR} fill="rgb(var(--sunken))" />
      <circle cx={well.cx} cy={well.cy} r={well.wellR} fill="none" stroke="rgb(var(--line) / 0.09)" strokeWidth={1.5} />

      {trail && (
        <path
          d={`M ${well.cx} ${well.cy} L ${trail}`}
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth={3.5}
          strokeDasharray="8 6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.9}
        />
      )}

      {last && (
        <g>
          <line
            x1={well.cx}
            y1={well.cy}
            x2={well.cx + v.x * reach * 0.82}
            y2={well.cy + v.y * reach * 0.82}
            stroke="rgb(var(--accent))"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <path
            d={`M ${well.cx + v.x * reach * 1.12} ${well.cy + v.y * reach * 1.12}
                L ${well.cx + v.x * reach * 0.78 - v.y * 12} ${well.cy + v.y * reach * 0.78 + v.x * 12}
                L ${well.cx + v.x * reach * 0.78 + v.y * 12} ${well.cy + v.y * reach * 0.78 - v.x * 12} Z`}
            fill="rgb(var(--accent))"
          />
        </g>
      )}

      {lit && <Halo shape={{ kind: 'circle', cx: well.cx, cy: well.cy, r: well.capR }} />}

      <g
        style={{
          transform: `translate(${(v.x * travel).toFixed(2)}px, ${(v.y * travel).toFixed(2)}px)`,
          transition: 'transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <circle cx={well.cx} cy={well.cy + 3} r={well.capR} fill="rgb(0 0 0 / 0.5)" />
        <circle
          cx={well.cx}
          cy={well.cy}
          r={well.capR}
          fill={lit ? 'rgb(var(--accent-soft))' : 'url(#ds-cap)'}
          stroke={lit ? 'rgb(var(--accent))' : 'rgb(var(--line) / 0.13)'}
          strokeWidth={lit ? 2.5 : 1.5}
        />
        {/* The dished top of a DualSense stick. */}
        <circle cx={well.cx} cy={well.cy} r={well.capR - 8} fill="none" stroke="rgb(0 0 0 / 0.38)" strokeWidth={6} />
        <circle
          cx={well.cx}
          cy={well.cy}
          r={well.capR - 14}
          fill={clickLit ? 'rgb(var(--accent))' : 'rgb(var(--sunken) / 0.9)'}
          stroke={clickLit ? '#ffffff' : 'transparent'}
          strokeWidth={2}
        />
      </g>
    </g>
  );
}

/* ================================================================= component */

export default function DualSense({
  active = [],
  sticks,
  interactive = false,
  selected = null,
  onSelect,
  pulse = false,
  className,
  caption,
  zoomOn = null,
  zoomPadding = 170,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const lit = new Set(active);
  const isLit = (id: ButtonId) => lit.has(id);
  const litNames = active.map((id) => BUTTONS[id].name).join(' and ');
  const capId = `ds-cap-${uid}`;

  return (
    <div className={className}>
      <svg
        viewBox={zoomOn ? zoomBox(zoomOn, zoomPadding) : `0 0 ${VIEW.w} ${VIEW.h}`}
        role="img"
        aria-describedby={caption ? capId : undefined}
        aria-label={
          caption ?? (active.length > 0 ? `DualSense controller, highlighting ${litNames}` : 'DualSense controller')
        }
        className="h-auto w-full select-none overflow-visible"
      >
        <defs>
          <linearGradient id={`ds-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#333a46" />
            <stop offset="38%" stopColor="#222835" />
            <stop offset="100%" stopColor="#141922" />
          </linearGradient>
          <linearGradient id={`ds-plate-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#171c24" />
            <stop offset="100%" stopColor="#0c0f15" />
          </linearGradient>
          <linearGradient id="ds-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a414d" />
            <stop offset="100%" stopColor="#1b202a" />
          </linearGradient>
          <linearGradient id={`ds-btn-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#39404c" />
            <stop offset="100%" stopColor="#1c222b" />
          </linearGradient>
          <linearGradient id={`ds-trig-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b323d" />
            <stop offset="100%" stopColor="#171c24" />
          </linearGradient>
          <linearGradient id={`ds-sheen-${uid}`} x1="0.1" y1="0" x2="0.45" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.11" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Triggers sit furthest back, then the bumpers, then the body. */}
        {(['l2', 'r2', 'l1', 'r1'] as const).map((id) => {
          const g = GEOMETRY[id];
          const trigger = id === 'l2' || id === 'r2';
          return (
            <g key={id}>
              {isLit(id) && <Halo shape={g.shape} pulse={pulse} />}
              <ShapeEl
                shape={g.shape}
                fill={isLit(id) ? 'rgb(var(--accent-soft))' : `url(#ds-${trigger ? 'trig' : 'btn'}-${uid})`}
                stroke={isLit(id) ? 'rgb(var(--accent))' : 'rgb(var(--line) / 0.11)'}
                strokeWidth={isLit(id) ? 2.5 : 1.5}
              />
              <text
                x={g.anchor.x}
                y={g.anchor.y + 6}
                textAnchor="middle"
                className="font-mono"
                fontSize={trigger ? 18 : 17}
                fontWeight={600}
                fill={isLit(id) ? '#ffffff' : 'rgb(var(--muted))'}
              >
                {BUTTONS[id].short}
              </text>
            </g>
          );
        })}

        {/* Body. */}
        <path d={BODY_PATH} fill="rgb(0 0 0 / 0.55)" transform="translate(0 9)" />
        <path d={BODY_PATH} fill={`url(#ds-body-${uid})`} stroke="rgb(var(--line) / 0.13)" strokeWidth={2} />
        <path d={BODY_PATH} fill={`url(#ds-sheen-${uid})`} />

        {/* Inner faceplate. */}
        <path d={FACEPLATE_PATH} fill={`url(#ds-plate-${uid})`} stroke="rgb(var(--line) / 0.06)" strokeWidth={1.5} />

        {/* Light bar, either side of the touchpad. */}
        {LIGHTBAR.map((bar, i) => (
          <rect
            key={i}
            x={bar.x}
            y={bar.y}
            width={bar.w}
            height={bar.h}
            rx={bar.rx}
            fill="rgb(var(--blue-bright))"
            opacity={0.32}
            className="animate-breathe"
          />
        ))}

        {/* Touchpad. */}
        {isLit('touchpad') && <Halo shape={{ kind: 'rect', ...TOUCHPAD }} pulse={pulse} />}
        <rect
          x={TOUCHPAD.x}
          y={TOUCHPAD.y}
          width={TOUCHPAD.w}
          height={TOUCHPAD.h}
          rx={TOUCHPAD.rx}
          fill={isLit('touchpad') ? 'rgb(var(--accent-soft) / 0.75)' : 'rgb(255 255 255 / 0.04)'}
          stroke={isLit('touchpad') ? 'rgb(var(--accent))' : 'rgb(var(--line) / 0.09)'}
          strokeWidth={isLit('touchpad') ? 2.5 : 1.5}
        />

        {/* Create and Options. */}
        {(['create', 'options'] as const).map((id) => (
          <g key={id}>
            {isLit(id) && <Halo shape={GEOMETRY[id].shape} pulse={pulse} />}
            <ShapeEl
              shape={GEOMETRY[id].shape}
              fill={isLit(id) ? 'rgb(var(--accent))' : 'rgb(255 255 255 / 0.1)'}
              stroke={isLit(id) ? '#ffffff' : 'rgb(var(--line) / 0.14)'}
              strokeWidth={isLit(id) ? 1.6 : 1.1}
            />
          </g>
        ))}

        {/* Directional pad. */}
        {([['dpad-up', 0, -1], ['dpad-down', 0, 1], ['dpad-left', -1, 0], ['dpad-right', 1, 0]] as const).map(
          ([id, dx, dy]) => (
            <g key={id}>
              {isLit(id) && <Halo shape={GEOMETRY[id].shape} pulse={pulse} />}
              <ShapeEl
                shape={GEOMETRY[id].shape}
                fill={isLit(id) ? 'rgb(var(--accent-soft))' : `url(#ds-btn-${uid})`}
                stroke={isLit(id) ? 'rgb(var(--accent))' : 'rgb(var(--line) / 0.11)'}
                strokeWidth={isLit(id) ? 2.5 : 1.4}
              />
              <DpadArrow dx={dx} dy={dy} lit={isLit(id)} />
            </g>
          ),
        )}

        {/* Face buttons. */}
        {(['triangle', 'circle', 'cross', 'square'] as const).map((id) => {
          const shape = GEOMETRY[id].shape;
          if (shape.kind !== 'circle') return null;
          const { cx, cy, r } = shape;
          return (
            <g key={id}>
              {isLit(id) && <Halo shape={shape} pulse={pulse} />}
              <circle cx={cx} cy={cy + 3} r={r} fill="rgb(0 0 0 / 0.45)" />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={isLit(id) ? 'rgb(var(--accent-soft))' : `url(#ds-btn-${uid})`}
                stroke={isLit(id) ? 'rgb(var(--accent))' : 'rgb(var(--line) / 0.13)'}
                strokeWidth={isLit(id) ? 2.5 : 1.5}
              />
              <FaceGlyph id={id} cx={cx} cy={cy} lit={isLit(id)} />
            </g>
          );
        })}

        {/* Sticks. */}
        <Stick well={STICK_L} state={sticks?.lstick} lit={isLit('lstick')} clickLit={isLit('l3')} />
        <Stick well={STICK_R} state={sticks?.rstick} lit={isLit('rstick')} clickLit={isLit('r3')} />

        {/* PS button and microphone mute. */}
        <circle cx={500} cy={366} r={15} fill="rgb(255 255 255 / 0.065)" stroke="rgb(var(--line) / 0.12)" strokeWidth={1.2} />
        <text x={500} y={371} textAnchor="middle" fontSize={12} fontWeight={700} fill="rgb(var(--faint))" className="font-mono">
          PS
        </text>
        <circle cx={500} cy={418} r={12} fill="rgb(255 255 255 / 0.05)" stroke="rgb(var(--line) / 0.1)" strokeWidth={1.2} />
        <rect x={496.5} y={412.5} width={7} height={8} rx={3.5} fill="rgb(var(--faint))" opacity={0.7} />

        {/* Hit areas last, so the drawing below them is never itself clickable. */}
        {interactive &&
          CLICKABLE.map((id) => {
            const g = GEOMETRY[id];
            const isSel = selected === id;
            return (
              <g key={`hit-${id}`}>
                {isSel && (
                  <ShapeEl
                    shape={g.shape}
                    grow={7}
                    fill="none"
                    stroke="rgb(var(--accent))"
                    strokeWidth={2.5}
                    strokeDasharray="7 6"
                  />
                )}
                <ShapeEl
                  shape={g.shape}
                  fill="transparent"
                  stroke="transparent"
                  strokeWidth={12}
                  tabIndex={0}
                  role="button"
                  aria-label={BUTTONS[id].name}
                  aria-pressed={isSel}
                  className="cursor-pointer outline-none focus-visible:stroke-accent/70"
                  onClick={() => onSelect?.(id)}
                  onKeyDown={(e: React.KeyboardEvent) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelect?.(id);
                    }
                  }}
                />
              </g>
            );
          })}
      </svg>

      {caption && (
        <p id={capId} className="mt-3 text-center text-sm text-muted">
          {caption}
        </p>
      )}
    </div>
  );
}

export { FACE, DPAD };

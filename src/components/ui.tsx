import { useState, type ReactNode } from 'react';
import { Check, ChevronDown, CircleAlert, FileText, Star, TriangleAlert } from 'lucide-react';
import type { Difficulty, Verification } from '../types';

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

/* ------------------------------------------------------------------ layout */

export function Panel({ children, className, raised }: { children: ReactNode; className?: string; raised?: boolean }) {
  return <div className={cx(raised ? 'panel-raised' : 'panel', className)}>{children}</div>;
}

export function PageHead({
  eyebrow,
  title,
  lead,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-6">
      <div className="min-w-0 max-w-2xl">
        {eyebrow && <p className="label mb-2">{eyebrow}</p>}
        <h1 className="text-[2.1rem] font-semibold leading-[1.1] sm:text-[2.6rem]">{title}</h1>
        {lead && <p className="prose-body mt-3 text-[1.02rem]">{lead}</p>}
      </div>
      {aside}
    </header>
  );
}

export function SectionHead({ title, blurb, id }: { title: string; blurb?: string; id?: string }) {
  return (
    <div className="mb-5" id={id}>
      <h2 className="text-[1.35rem] font-semibold">{title}</h2>
      {blurb && <p className="prose-body mt-1.5">{blurb}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------- chips */

export function Kbd({ children }: { children: ReactNode }) {
  return <span className="kbd">{children}</span>;
}

export function Pill({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'good' | 'warn' | 'danger';
  className?: string;
}) {
  const tones = {
    neutral: 'border-line/14 bg-line/[0.06] text-muted',
    accent: 'border-accent/35 bg-accent/12 text-accent',
    good: 'border-good/35 bg-good/12 text-good',
    warn: 'border-warn/35 bg-warn/12 text-warn',
    danger: 'border-danger/35 bg-danger/12 text-danger',
  } as const;
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const DIFFICULTY_TONE = {
  beginner: 'good',
  intermediate: 'accent',
  advanced: 'warn',
} as const;

export function DifficultyPill({ level }: { level: Difficulty }) {
  const label = level.charAt(0).toUpperCase() + level.slice(1);
  return <Pill tone={DIFFICULTY_TONE[level]}>{label}</Pill>;
}

/* ------------------------------------------------------ accuracy signalling */

const VERIFICATION: Record<Verification, { label: string; tone: 'good' | 'accent' | 'neutral' | 'warn'; help: string }> = {
  official: {
    label: 'Official',
    tone: 'good',
    help: 'Confirmed in material published by PlayStation, EA, Rockstar or Activision.',
  },
  community: {
    label: 'Cross checked',
    tone: 'accent',
    help: 'Agreed across reliable specialist gaming references, but not stated on an official page.',
  },
  'carried-over': {
    label: 'Carried over',
    tone: 'neutral',
    help: 'Unchanged from the previous edition and not restated for this title. Confirm in the game controls menu.',
  },
  unverified: {
    label: 'Unverified',
    tone: 'warn',
    help: 'Not confirmed. Treat this as a lead to check in game, not as fact.',
  },
};

export function VerificationBadge({ level, compact }: { level: Verification; compact?: boolean }) {
  const v = VERIFICATION[level];
  const Icon = level === 'unverified' ? TriangleAlert : level === 'official' ? Check : FileText;
  return (
    <span title={v.help}>
      <Pill tone={v.tone}>
        <Icon size={12} aria-hidden />
        {compact ? v.label : v.label}
      </Pill>
    </span>
  );
}

export function VerificationNote({ level }: { level: Verification }) {
  if (level === 'official') return null;
  const v = VERIFICATION[level];
  return (
    <p className="mt-3 flex items-start gap-2 rounded-lg border border-line/10 bg-sunken/70 p-3 text-[0.82rem] leading-relaxed text-muted">
      <CircleAlert size={15} className="mt-0.5 shrink-0 text-warn" aria-hidden />
      <span>{v.help}</span>
    </p>
  );
}

/* ------------------------------------------------------------------- stars */

export function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${count} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={13}
          className={i < count ? 'fill-warn text-warn' : 'text-line/25'}
          aria-hidden
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ buttons */

export function Button({
  children,
  onClick,
  variant = 'ghost',
  size = 'md',
  className,
  disabled,
  title,
  type = 'button',
  'aria-pressed': ariaPressed,
  'aria-label': ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'solid' | 'ghost' | 'quiet';
  size?: 'sm' | 'md';
  className?: string;
  disabled?: boolean;
  title?: string;
  type?: 'button' | 'submit';
  'aria-pressed'?: boolean;
  'aria-label'?: string;
}) {
  const variants = {
    solid: 'bg-accent text-[#06080c] hover:bg-accent/90 border-transparent font-semibold',
    ghost: 'border-line/14 bg-line/[0.05] text-ink hover:bg-line/[0.1]',
    quiet: 'border-transparent text-muted hover:text-ink hover:bg-line/[0.06]',
  } as const;
  const sizes = { sm: 'px-2.5 py-1.5 text-[0.78rem]', md: 'px-3.5 py-2 text-[0.85rem]' } as const;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-pressed={ariaPressed}
      aria-label={ariaLabel}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ feedback */

export function EmptyState({ title, blurb, action }: { title: string; blurb?: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl2 border border-dashed border-line/14 px-6 py-14 text-center">
      <p className="font-display text-lg font-medium text-ink">{title}</p>
      {blurb && <p className="prose-body mx-auto mt-2 max-w-sm">{blurb}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function Meter({ value, total, label }: { value: number; total: number; label?: string }) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        {label && <span className="label">{label}</span>}
        <span className="font-mono text-sm text-ink">
          {value}
          <span className="text-faint"> / {total}</span>
        </span>
      </div>
      <div
        className="mt-2 h-1.5 overflow-hidden rounded-full bg-line/10"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? 'Progress'}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/** A labelled list used throughout the tutorials for "when to use", mistakes and so on. */
export function Bullets({
  title,
  items,
  tone = 'neutral',
  icon: Icon,
}: {
  /* Optional: inside a fold the section heading is the title already. */
  title?: string;
  items: string[];
  tone?: 'neutral' | 'good' | 'warn';
  icon?: typeof Check;
}) {
  if (items.length === 0) return null;
  const dot = tone === 'warn' ? 'bg-warn/70' : tone === 'good' ? 'bg-good/70' : 'bg-accent/70';
  return (
    <div>
      <p className="label mb-2.5 flex items-center gap-1.5">
        {Icon && <Icon size={12} aria-hidden />}
        {title}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[0.88rem] leading-relaxed text-muted">
            <span className={cx('mt-[0.52rem] h-1 w-1 shrink-0 rounded-full', dot)} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


/*
  A section you open.

  The move cards carry a lot: timing, positioning, when to use it, what
  goes wrong, two levels of tip, what it combines with and where the whole
  thing was checked. Laid out flat that is a page of scrolling for whichever
  part you actually wanted, and on a phone it reads as a wall. Named
  sections that open make the card an index of itself.
*/
export function Fold({
  title,
  count,
  tone = 'neutral',
  defaultOpen = false,
  children,
}: {
  title: string;
  /** Shown beside the title, for a section that is a list. */
  count?: number;
  tone?: 'neutral' | 'warn';
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-line/10 first:border-t-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-ink"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span
            className={cx(
              'text-[0.9rem] font-semibold leading-snug',
              tone === 'warn' ? 'text-warn' : 'text-ink',
            )}
          >
            {title}
          </span>
          {count !== undefined && count > 0 && (
            <span className="shrink-0 rounded-full bg-line/10 px-1.5 py-0.5 text-[0.7rem] font-medium tabular-nums text-faint">
              {count}
            </span>
          )}
        </span>
        <ChevronDown
          size={16}
          className={cx('shrink-0 text-faint transition-transform', open && 'rotate-180')}
        />
      </button>
      {open && <div className="animate-rise pb-4">{children}</div>}
    </div>
  );
}

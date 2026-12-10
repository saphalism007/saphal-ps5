const token = (name) => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Hover styles only where a pointer can hover, so nothing stays lit after a tap.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        bg: token('--bg'),
        surface: token('--surface'),
        raised: token('--raised'),
        sunken: token('--sunken'),
        line: token('--line'),
        ink: token('--ink'),
        muted: token('--muted'),
        faint: token('--faint'),
        blue: token('--blue'),
        'blue-bright': token('--blue-bright'),
        'blue-deep': token('--blue-deep'),
        'on-blue': token('--on-blue'),
        accent: token('--accent'),
        'accent-soft': token('--accent-soft'),
        good: token('--good'),
        warn: token('--warn'),
        danger: token('--danger'),
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          'Inter',
          'ui-sans-serif',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          '"SF Pro Display"',
          '-apple-system',
          'BlinkMacSystemFont',
          'Inter',
          'ui-sans-serif',
          'sans-serif',
        ],
        mono: ['"SF Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        hair: '-0.011em',
      },
      borderRadius: { xl2: '1.25rem', xl3: '1.75rem' },
      boxShadow: {
        soft: '0 1px 2px rgb(0 0 0 / 0.4), 0 14px 40px -24px rgb(0 0 0 / 0.75)',
        lift: '0 2px 6px rgb(0 0 0 / 0.45), 0 30px 70px -30px rgb(0 0 0 / 0.9)',
        glow: '0 0 0 1px rgb(var(--blue) / 0.5), 0 0 34px -6px rgb(var(--blue) / 0.5)',
        inset: 'inset 0 1px 0 0 rgb(255 255 255 / 0.06)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgb(var(--blue) / 0.22), transparent 70%)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fade: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        sheet: {
          '0%': { opacity: '0', transform: 'translateY(26px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pressPulse: {
          '0%': { opacity: '0.35', transform: 'scale(0.86)' },
          '55%': { opacity: '1', transform: 'scale(1.06)' },
          '100%': { opacity: '0.35', transform: 'scale(0.86)' },
        },
        sweep: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        /* The step timer on the controller demo, so a sequence visibly runs. */
        fill: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        rise: 'rise 0.34s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        fade: 'fade 0.22s ease both',
        sheet: 'sheet 0.28s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        press: 'pressPulse 1.1s ease-in-out infinite',
        sweep: 'sweep 1.6s ease-in-out infinite',
        breathe: 'breathe 2.4s ease-in-out infinite',
        fill: 'fill linear both',
      },
    },
  },
  plugins: [],
};

/*
  The app mark.

  Exactly the drawing in public/icon.svg, as a component, so the logo on the
  installed icon and the logo inside the app are the same thing rather than
  two drawings that drift apart. Change one, change the other.
*/
export default function Logo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="Saphal PS5"
    >
      <defs>
        <linearGradient id="saphal-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a4e9c" />
          <stop offset="0.52" stopColor="#0070d1" />
          <stop offset="1" stopColor="#38a0ff" />
        </linearGradient>
        <radialGradient id="saphal-sheen" cx="0.28" cy="0.1" r="0.9">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="#06080c" />
      <rect width="512" height="512" rx="112" fill="url(#saphal-tile)" />
      <rect width="512" height="512" rx="112" fill="url(#saphal-sheen)" />
      <circle cx="256" cy="256" r="182" fill="none" stroke="#ffffff" strokeOpacity="0.13" strokeWidth="9" />
      <path
        d="M152 406 A182 182 0 0 1 152 106"
        fill="none"
        stroke="#9fe0ff"
        strokeOpacity="0.95"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M332 180 A76 76 0 1 0 256 256 A76 76 0 1 1 180 332"
        fill="none"
        stroke="#ffffff"
        strokeWidth="52"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoMarkProps {
  className?: string;
}

/* Nikos Lefakis monogram: N and L side by side on a dark squircle, with the foot
   of the L ending in a green block cursor (the same green as the "open to work"
   status dot). Keep in sync with public/icon.svg and the mark in opengraph-image.tsx. */
export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="18" fill="#0b1020" />
      <rect x="0.5" y="0.5" width="63" height="63" rx="17.5" stroke="#ffffff" strokeOpacity="0.16" />
      <path
        d="M11 46 V18 L26 46 V18 M35 18 V46 H45"
        stroke="#ffffff"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="48" y="35" width="6" height="14" rx="1.6" fill="#34d399" />
    </svg>
  );
}

interface LogoMarkProps {
  className?: string;
}

/* Nikos Lefakis monogram in the site's poster style: cream N and L on a cobalt tile with a
   3.5px ink border and a hard offset shadow; the foot of the L ends in an acid-green block
   cursor. Keep in sync with public/icon.svg (designed in Figma, option A). */
export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="6" y="6" width="60" height="60" rx="16" fill="#0a0b12" />
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#16205b" stroke="#0a0b12" strokeWidth="3.5" />
      <path d="M11 46V18L26 46V18M35 18V46H45" stroke="#f4efe6" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="48" y="33" width="7" height="15" rx="1.5" fill="#ff6b57" stroke="#0a0b12" strokeWidth="2.2" />
    </svg>
  );
}

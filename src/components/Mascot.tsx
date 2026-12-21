// A small animated character for the hero badge (original artwork, not a photo):
// a friendly "backend bot" that blinks, bobs, and pulses its antenna. Pure SVG + CSS;
// the motion stops when the visitor prefers reduced motion (see globals.css).

export default function Mascot({ size = 36 }: { size?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className="mascot rounded-full bg-[#1b2a33] ring-1 ring-rule"
    >
      <g className="mascot-bob">
        <line x1="32" y1="12" x2="32" y2="19" stroke="#9fb4bd" strokeWidth="2.5" strokeLinecap="round" />
        <circle className="mascot-antenna" cx="32" cy="10" r="3.2" fill="#34d399" />
        <rect x="14" y="19" width="36" height="28" rx="11" fill="#e8eef0" />
        <rect x="9" y="29" width="5" height="9" rx="2.5" fill="#9fb4bd" />
        <rect x="50" y="29" width="5" height="9" rx="2.5" fill="#9fb4bd" />
        <rect x="19" y="26" width="26" height="15" rx="7" fill="#0e171c" />
        <g className="mascot-eyes">
          <ellipse cx="26.5" cy="33.5" rx="2.6" ry="3.4" fill="#34d399" />
          <ellipse cx="37.5" cy="33.5" rx="2.6" ry="3.4" fill="#34d399" />
        </g>
        <path d="M28 44.5q4 2.2 8 0" fill="none" stroke="#9fb4bd" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <rect x="22" y="52" width="20" height="6" rx="3" fill="#e8eef0" opacity=".85" />
    </svg>
  );
}

type BrandMarkProps = {
  className?: string;
};

/**
 * AziNxt geometric monogram: an angular "A" in warm gold on an obsidian tile.
 * Drawn on a 40x40 grid so it stays sharp from 16px favicon to navbar size.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10"
        fill="#0B1020"
        stroke="#D5AA5A"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 29.5 20 10l10.5 19.5"
        fill="none"
        stroke="#D5AA5A"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M15.4 23.2h9.2"
        fill="none"
        stroke="#D5AA5A"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

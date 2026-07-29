/**
 * The guide's mark: a rounded "box" with a loop arrow inside — literally
 * "you design the box, the loop runs inside it." Flat, single accent colour,
 * no gradient, no glow.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="The Software Lifecycle Guide"
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="34"
        height="34"
        rx="9"
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
      />
      <path
        d="M27 15.5a8 8 0 1 0 1.2 7.3"
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M27.5 11.5 L27.8 16 L23.3 15.7 Z"
        fill="hsl(var(--ochre))"
      />
    </svg>
  );
}

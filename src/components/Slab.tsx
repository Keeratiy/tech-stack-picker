interface SlabProps {
  color: string;
  /** Number of picks. Zero draws an empty outline; more picks, thicker slab. */
  count: number;
  className?: string;
}

export function Slab({ color, count, className = "" }: SlabProps) {
  const filled = count > 0;
  const depth = filled ? Math.min(6 + count * 2, 18) : 4;
  const side = (shade: number) =>
    filled ? `color-mix(in oklab, ${color}, var(--color-ink) ${shade}%)` : "none";

  return (
    <svg
      viewBox="0 0 120 66"
      className={`overflow-visible ${filled ? "animate-land" : ""} ${className}`}
      stroke={filled ? "var(--color-ink)" : "#8b9a95"}
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={`M2 24 60 46v${depth}L2 ${24 + depth}z`} fill={side(18)} />
      <path d={`M118 24 60 46v${depth}l58-22z`} fill={side(34)} />
      <path
        d="M60 2 118 24 60 46 2 24z"
        fill={filled ? color : "var(--color-ground)"}
      />
    </svg>
  );
}

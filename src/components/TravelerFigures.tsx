type Props = { count: 1 | 2 | 3; className?: string };

function Figure({ tone }: { tone: "primary" | "ink" | "star" }) {
  const fill =
    tone === "primary" ? "var(--primary)" : tone === "star" ? "var(--star-ink)" : "var(--ink)";
  return (
    <svg
      width="36"
      height="76"
      viewBox="0 0 46 96"
      aria-hidden="true"
      className="h-[46px] w-[22px] shrink-0 sm:h-[76px] sm:w-[36px]"
    >
      <g fill={fill}>
        {/* head */}
        <circle cx="23" cy="13" r="8" />
        {/* body, seen from behind */}
        <path d="M13 24h20a7 7 0 0 1 7 7v22a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V31a7 7 0 0 1 7-7Z" />
        {/* backpack */}
        <rect x="14" y="28" width="18" height="20" rx="5" opacity="0.45" />
        {/* legs */}
        <rect x="14" y="57" width="7" height="30" rx="3.5" />
        <rect x="25" y="57" width="7" height="30" rx="3.5" />
      </g>
      <ellipse cx="23" cy="91" rx="17" ry="3.5" fill={fill} opacity="0.16" />
    </svg>
  );
}

export function TravelerFigures({ count, className = "" }: Props) {
  const tones: Array<"primary" | "ink" | "star"> = ["primary", "ink", "star"];
  return (
    <div className={`flex items-end justify-center gap-2 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Figure key={i} tone={tones[i]!} />
      ))}
    </div>
  );
}

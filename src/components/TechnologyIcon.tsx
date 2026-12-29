import { useState } from "react";
import { iconUrl } from "../lib/prompts";
import type { Technology } from "../types/catalog";

interface TechnologyIconProps {
  technology: Technology;
  className?: string;
}

export function TechnologyIcon({
  technology,
  className = "size-5",
}: TechnologyIconProps) {
  const [failed, setFailed] = useState(false);

  if (!technology.icon || failed) {
    return (
      <span
        className={`grid shrink-0 place-items-center rounded-sm bg-ink text-xs font-bold text-surface ${className}`}
        aria-hidden="true"
      >
        {technology.name[0].toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`${iconUrl(technology.icon)}/12211d`}
      className={`shrink-0 ${className}`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

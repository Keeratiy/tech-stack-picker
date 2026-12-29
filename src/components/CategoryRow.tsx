import { Check } from "lucide-react";
import { useState } from "react";
import type { TechnologyCategory } from "../types/catalog";
import { TechnologyIcon } from "./TechnologyIcon";

interface CategoryRowProps {
  category: TechnologyCategory;
  selectedIds: string[];
  onToggle: (category: TechnologyCategory, technologyId: string) => void;
}

export function CategoryRow({
  category,
  selectedIds,
  onToggle,
}: CategoryRowProps) {
  const [previewId, setPreviewId] = useState<string | null>(null);
  const shownId = previewId ?? selectedIds.at(-1);
  const shown = category.technologies.find(({ id }) => id === shownId);

  return (
    <article
      className="grid gap-4 border-t border-line py-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8"
      aria-labelledby={`${category.id}-name`}
    >
      <div className="md:min-h-32">
        <h3 id={`${category.id}-name`} className="text-lg leading-6 font-bold">
          {category.name}
        </h3>
        <p className="mt-0.5 text-sm text-muted">
          {category.description}.{" "}
          <span className="font-semibold whitespace-nowrap text-ink">
            {category.mode === "single" ? "Pick one." : "Pick any."}
          </span>
        </p>
        {/* Chips carry the same text for screen readers via aria-describedby. */}
        <p
          className="mt-3 hidden border-l-4 border-(--layer) pl-3 text-sm leading-5 md:block"
          aria-hidden="true"
          hidden={!shown}
        >
          {shown && (
            <>
              <strong className="font-semibold">{shown.name}.</strong>{" "}
              {shown.description}
            </>
          )}
        </p>
      </div>
      <ul className="flex flex-wrap content-start gap-2">
        {category.technologies.map((technology) => {
          const selected = selectedIds.includes(technology.id);
          const descriptionId = `${category.id}-${technology.id}-description`;
          return (
            <li key={technology.id}>
              <button
                type="button"
                aria-pressed={selected}
                aria-describedby={descriptionId}
                onClick={() => onToggle(category, technology.id)}
                onMouseEnter={() => setPreviewId(technology.id)}
                onMouseLeave={() => setPreviewId(null)}
                onFocus={() => setPreviewId(technology.id)}
                onBlur={() => setPreviewId(null)}
                className={`relative flex min-h-11 items-center gap-2.5 rounded-md border-[1.5px] px-3 text-left text-sm font-medium transition-colors ${selected ? "border-ink bg-(--layer)" : "border-transparent bg-surface hover:border-ink"}`}
              >
                <TechnologyIcon technology={technology} />
                {technology.name}
                {selected && (
                  <span
                    className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-ink text-surface"
                    aria-hidden="true"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
              </button>
              <span id={descriptionId} className="sr-only">
                {technology.description}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

import { ArrowLeft, ExternalLink, X } from "lucide-react";
import { layers } from "../data/layers";
import { buildArchitecturePrompt, buildMermaidPrompt } from "../lib/prompts";
import type { SelectedCategory, TechnologyCategory } from "../types/catalog";
import { CopyButton } from "./CopyButton";
import { Slab } from "./Slab";
import { TechnologyIcon } from "./TechnologyIcon";

interface StackSummaryProps {
  selectedCategories: SelectedCategory[];
  selectedCount: number;
  onRemove: (category: TechnologyCategory, technologyId: string) => void;
  onBack: () => void;
}

export function StackSummary({
  selectedCategories,
  selectedCount,
  onRemove,
  onBack,
}: StackSummaryProps) {
  const groups = layers.map((layer) => ({
    layer,
    items: selectedCategories.filter(
      ({ category }) => category.layer === layer.id,
    ),
  }));
  const filled = groups.filter(({ items }) => items.length > 0);
  const empty = groups.filter(({ items }) => items.length === 0);

  return (
    <div className="mx-auto max-w-5xl">
      <button
        type="button"
        onClick={onBack}
        className="-ml-3 flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold hover:bg-surface"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to picker
      </button>

      <header className="mt-6 flex flex-wrap items-end justify-between gap-6 pb-10">
        <div>
          <h1
            id="summary-heading"
            tabIndex={-1}
            className="scroll-mt-32 type-wide text-5xl leading-none outline-none sm:text-6xl"
          >
            Your stack
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            {selectedCount}{" "}
            {selectedCount === 1 ? "technology" : "technologies"} across{" "}
            {filled.length} of {layers.length} layers.
            {filled.length > 0 && empty.length > 0 && (
              <> Still empty: {empty.map(({ layer }) => layer.name).join(", ")}.</>
            )}
          </p>
        </div>
        {selectedCount > 0 && (
          <div className="flex flex-wrap gap-2">
            <CopyButton
              label="Copy image prompt"
              getText={() => buildArchitecturePrompt(selectedCategories)}
            />
            <CopyButton
              label="Copy Mermaid prompt"
              getText={() => buildMermaidPrompt(selectedCategories)}
            />
          </div>
        )}
      </header>

      {selectedCount === 0 && (
        <p className="border-t border-line py-10">
          Your stack is empty. Go back to the picker and choose a technology to
          start it.
        </p>
      )}

      {filled.map(({ layer, items }) => (
        <section
          key={layer.id}
          aria-labelledby={`summary-${layer.id}`}
          className="grid gap-x-10 gap-y-4 border-t-[1.5px] border-ink py-8 md:grid-cols-[13rem_minmax(0,1fr)]"
        >
          <div className="flex items-center gap-4 md:block">
            <Slab
              color={layer.color}
              count={items.reduce((n, item) => n + item.technologies.length, 0)}
              className="w-20 md:w-32"
            />
            <h2
              id={`summary-${layer.id}`}
              className="type-wide text-xl md:mt-3"
            >
              {layer.name}
            </h2>
          </div>
          <div className="space-y-8">
            {items.map(({ category, technologies }) => (
              <section key={category.id}>
                <h3 className="text-sm font-semibold text-muted">
                  {category.name}
                </h3>
                <ul className="mt-3 space-y-5">
                  {technologies.map((technology) => (
                    <li key={technology.id} className="flex items-start gap-4">
                      <TechnologyIcon
                        technology={technology}
                        className="mt-0.5 size-7"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-lg leading-7 font-bold">
                          {technology.name}
                        </h4>
                        <p>{technology.description}</p>
                        <ul
                          className="mt-1 text-sm text-muted"
                          aria-label="Strengths"
                        >
                          {technology.strengths.map((strength) => (
                            <li
                              key={strength}
                              className="mr-4 inline-block"
                            >
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex shrink-0">
                        <a
                          href={technology.website}
                          target="_blank"
                          rel="noreferrer"
                          className="grid size-10 place-items-center rounded-md hover:bg-surface"
                          aria-label={`Open ${technology.name} website`}
                          title="Open website"
                        >
                          <ExternalLink className="size-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onRemove(category, technology.id)}
                          className="grid size-10 place-items-center rounded-md hover:bg-surface"
                          aria-label={`Remove ${technology.name}`}
                          title="Remove"
                        >
                          <X className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

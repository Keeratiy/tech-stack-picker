import type { Layer } from "../data/layers";
import type { SelectionState, TechnologyCategory } from "../types/catalog";
import { CategoryRow } from "./CategoryRow";

interface LayerSectionProps {
  layer: Layer;
  categories: TechnologyCategory[];
  selections: SelectionState;
  onToggle: (category: TechnologyCategory, technologyId: string) => void;
}

export function LayerSection({
  layer,
  categories,
  selections,
  onToggle,
}: LayerSectionProps) {
  const headingId = `layer-${layer.id}`;
  return (
    <section
      aria-labelledby={headingId}
      className="mb-12"
      style={{ "--layer": layer.color } as React.CSSProperties}
    >
      <header className="mb-6 rounded-md bg-(--layer) px-5 py-5 sm:px-6">
        <h2
          id={headingId}
          tabIndex={-1}
          className="scroll-mt-32 type-wide text-3xl leading-none outline-none sm:text-4xl lg:scroll-mt-36"
        >
          {layer.name}
        </h2>
        <p className="mt-2">{layer.description}</p>
      </header>
      {categories.map((category) => (
        <CategoryRow
          key={category.id}
          category={category}
          selectedIds={selections[category.id] ?? []}
          onToggle={onToggle}
        />
      ))}
    </section>
  );
}

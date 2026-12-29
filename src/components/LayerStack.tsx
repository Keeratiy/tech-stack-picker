import { useEffect, useRef } from "react";
import { layers } from "../data/layers";
import type { LayerId, SelectedCategory } from "../types/catalog";
import { Slab } from "./Slab";

interface LayerStackProps {
  /** Null while a search spans every layer. */
  activeLayer: LayerId | null;
  selectedCategories: SelectedCategory[];
  onSelect: (layer: LayerId) => void;
}

/** The stack itself: a tab strip on small screens, exploded slabs on large. */
export function LayerStack({
  activeLayer,
  selectedCategories,
  onSelect,
}: LayerStackProps) {
  const navRef = useRef<HTMLElement>(null);

  // Keep the active layer visible in the small-screen strip.
  useEffect(() => {
    const nav = navRef.current;
    const item = nav?.querySelector<HTMLElement>("[aria-current]")
      ?.parentElement;
    if (nav && item) nav.scrollLeft = item.offsetLeft - 16;
  }, [activeLayer]);

  return (
    <nav
      ref={navRef}
      aria-label="Layers"
      className="sticky top-0 z-20 -mx-4 overflow-x-auto [scrollbar-width:none] border-b border-line bg-ground px-4 py-2 sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:overflow-visible lg:border-0 lg:p-0"
    >
      <ol className="flex gap-1 lg:flex-col lg:gap-0">
        {layers.map((layer, index) => {
          const picks = selectedCategories
            .filter(({ category }) => category.layer === layer.id)
            .flatMap(({ technologies }) => technologies);
          const active = layer.id === activeLayer;
          return (
            <li
              key={layer.id}
              className="relative shrink-0"
              style={{ zIndex: layers.length - index }}
            >
              <button
                type="button"
                aria-current={active ? "true" : undefined}
                aria-label={`${layer.name}, ${picks.length} picked`}
                onClick={() => onSelect(layer.id)}
                className={`group flex items-center gap-2 rounded-md px-2 py-1.5 text-left lg:h-14 lg:w-full lg:gap-5 lg:py-0 ${active ? "bg-surface lg:bg-transparent" : ""}`}
              >
                <Slab
                  color={layer.color}
                  count={picks.length}
                  className={`w-9 shrink-0 transition-[translate] duration-200 lg:w-28 ${active ? "lg:translate-x-3" : "lg:group-hover:translate-x-1.5"}`}
                />
                <span className="min-w-0">
                  <span
                    className={`block whitespace-nowrap ${active ? "font-bold underline decoration-[3px] underline-offset-4" : "font-medium"}`}
                  >
                    {layer.name}
                  </span>
                  <span className="mt-0.5 hidden truncate text-sm text-muted lg:block">
                    {picks.length
                      ? picks.map(({ name }) => name).join(", ")
                      : "Empty"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LayerSection } from "./components/LayerSection";
import { LayerStack } from "./components/LayerStack";
import { SearchField } from "./components/SearchField";
import { StackSummary } from "./components/StackSummary";
import { layers } from "./data/layers";
import technologies from "./data/technologies.json";
import { useStackPicker } from "./hooks/useStackPicker";
import type { Catalog, LayerId } from "./types/catalog";

const catalog = technologies as Catalog;

function App() {
  const picker = useStackPicker(catalog);
  const [pageView, setPageView] = useState<"picker" | "summary">("picker");
  const [activeLayer, setActiveLayer] = useState<LayerId>("interface");
  const pendingHeading = useRef<{ id: string; focus: boolean } | null>(null);

  // After a view or layer change, bring its heading into view.
  useEffect(() => {
    if (!pendingHeading.current) return;
    const { id, focus } = pendingHeading.current;
    pendingHeading.current = null;
    const heading = document.getElementById(id);
    heading?.scrollIntoView?.({ block: "start" });
    if (focus) heading?.focus({ preventScroll: true });
  }, [pageView, activeLayer, picker.query]);

  function navigateTo(view: "picker" | "summary") {
    pendingHeading.current = { id: `${view}-heading`, focus: true };
    setPageView(view);
  }

  function openLayer(layer: LayerId, focus = false) {
    pendingHeading.current = { id: `layer-${layer}`, focus };
    picker.setQuery("");
    setActiveLayer(layer);
  }

  if (pageView === "summary") {
    return (
      <main className="min-h-svh px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <StackSummary
          selectedCategories={picker.selectedCategories}
          selectedCount={picker.selectedCount}
          onRemove={picker.toggle}
          onBack={() => navigateTo("picker")}
        />
      </main>
    );
  }

  const searching = picker.query.trim() !== "";
  const visibleLayers = layers
    .filter(({ id }) => searching || id === activeLayer)
    .map((layer) => ({
      layer,
      categories: picker.catalog.categories.filter(
        (category) => category.layer === layer.id,
      ),
    }))
    .filter(({ categories }) => categories.length > 0);
  const nextLayer =
    layers[layers.findIndex(({ id }) => id === activeLayer) + 1];

  return (
    <main className="mx-auto min-h-svh max-w-[1500px] px-4 pb-28 sm:px-6 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:pb-0">
      <div className="contents lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:gap-6 lg:overflow-x-clip lg:overflow-y-auto lg:py-8">
        <header className="py-6 lg:p-0">
          <h1
            id="picker-heading"
            tabIndex={-1}
            className="scroll-mt-10 type-wide text-3xl leading-none outline-none lg:text-4xl"
          >
            Tech Stack Picker
          </h1>
        </header>
        <LayerStack
          activeLayer={searching ? null : activeLayer}
          selectedCategories={picker.selectedCategories}
          onSelect={(layer) => openLayer(layer)}
        />
        {picker.selectedCount > 0 ? (
          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-line bg-ground px-4 py-3 sm:px-6 lg:static lg:mt-auto lg:border-0 lg:bg-transparent lg:p-0">
            <button
              type="button"
              onClick={() => navigateTo("summary")}
              className="flex min-h-12 flex-1 items-center justify-between rounded-md bg-ink px-4 font-semibold text-surface hover:bg-ink/85"
            >
              Review stack ({picker.selectedCount})
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={picker.clear}
              className="min-h-12 rounded-md px-4 font-semibold hover:bg-surface"
            >
              Clear all
            </button>
          </div>
        ) : (
          <p className="hidden text-sm text-muted lg:mt-auto lg:block">
            Pick a technology and its layer fills in. Your picks are saved in
            this browser.
          </p>
        )}
      </div>

      <div className="min-w-0 pt-5 lg:pt-8 lg:pb-16">
        <div className="mb-6">
          <SearchField query={picker.query} onChange={picker.setQuery} />
        </div>
        {visibleLayers.map(({ layer, categories }) => (
          <LayerSection
            key={layer.id}
            layer={layer}
            categories={categories}
            selections={picker.selections}
            onToggle={picker.toggle}
          />
        ))}
        {searching && visibleLayers.length === 0 && (
          <p className="py-10" role="status">
            Nothing matches “{picker.query}”. Try a shorter word, or what the
            tool does, like “cache” or “auth”.
          </p>
        )}
        {!searching && nextLayer && (
          <button
            type="button"
            onClick={() => openLayer(nextLayer.id, true)}
            className="flex min-h-12 items-center gap-3 rounded-md border-[1.5px] border-ink px-5 font-semibold hover:bg-surface"
          >
            Next layer: {nextLayer.name}
            <ArrowDown className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </main>
  );
}

export default App;

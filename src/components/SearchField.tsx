import { Search, X } from "lucide-react";

interface SearchFieldProps {
  query: string;
  onChange: (query: string) => void;
}

export function SearchField({ query, onChange }: SearchFieldProps) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        value={query}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search technologies"
        placeholder="Search every layer: Postgres, queue, open source"
        className="h-12 w-full rounded-md border-[1.5px] border-line bg-surface px-12 placeholder:text-muted focus:border-ink"
      />
      {query && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-md hover:bg-ground"
          aria-label="Clear search"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

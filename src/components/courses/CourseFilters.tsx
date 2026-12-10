"use client";

import { Search, X } from "lucide-react";

interface CourseFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedMode: string;
  onModeChange: (value: string) => void;
  resultCount: number;
  onClear: () => void;
}

const MODES = ["All", "Online", "Offline", "Online and Offline"];

export function CourseFilters({
  searchQuery,
  onSearchChange,
  selectedMode,
  onModeChange,
  resultCount,
  onClear,
}: CourseFiltersProps) {
  const hasActive = searchQuery.trim() !== "" || selectedMode !== "All";

  return (
    <div className="rounded-xl border border-forest/20 bg-white p-4 shadow-[0_6px_22px_rgba(5,45,27,0.05)] sm:p-5">
      <div className="grid gap-3.5 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses by title or topic..."
            aria-label="Search courses"
            className="w-full appearance-none rounded-lg border border-forest/20 bg-ivory/60 py-2.5 pl-10 pr-4 text-base text-charcoal placeholder:text-charcoal/50 transition-colors focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 md:col-span-6 md:flex-nowrap md:justify-center">
          {MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onModeChange(mode)}
              className={`whitespace-nowrap rounded-lg border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                selectedMode === mode
                  ? "border-forest bg-forest text-ivory shadow-sm"
                  : "border-forest/20 bg-ivory/60 text-forest hover:border-forest/55 hover:bg-ivory"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
          <span className="whitespace-nowrap rounded-full border border-forest/15 bg-ivory px-3 py-1 text-xs font-semibold text-forest">
            {resultCount} {resultCount === 1 ? "programme" : "programmes"}
          </span>
          {hasActive && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-forest"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

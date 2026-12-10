"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { MEDICINE_CATEGORIES } from "@/data/medicines";

interface ProductFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  resultCount: number;
  onClear: () => void;
}

export function ProductFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  resultCount,
  onClear,
}: ProductFiltersProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hasActiveFilters = searchQuery.trim() !== "" || selectedCategory !== "All";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const options = ["All", ...MEDICINE_CATEGORIES];

  return (
    <div className="rounded-xl border border-forest/20 bg-white p-4 shadow-[0_6px_22px_rgba(5,45,27,0.05)] sm:p-5">
      <div className="grid gap-3.5 md:grid-cols-12 md:items-center">
        {/* Search Input */}
        <div className="relative md:col-span-6">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search approved preparations by name..."
            aria-label="Search traditional preparations"
            className="w-full appearance-none rounded-lg border border-forest/20 bg-ivory/60 py-2.5 pl-10 pr-4 text-base text-charcoal placeholder:text-charcoal/50 transition-colors focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
          />
        </div>

        {/* Custom Designed Category Dropdown */}
        <div ref={dropdownRef} className="relative md:col-span-4">
          <button
            type="button"
            onClick={() => setDropdownOpen((p) => !p)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="flex w-full items-center justify-between gap-2 rounded-lg border border-forest/20 bg-ivory/60 px-3.5 py-2.5 text-left text-sm font-medium text-forest transition-colors hover:border-forest/50 focus:border-forest focus:outline-none"
          >
            <span className="flex items-center gap-2 truncate">
              <SlidersHorizontal
                className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <span className="truncate">
                {selectedCategory === "All"
                  ? "All Approved Categories"
                  : selectedCategory}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-forest/70 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180 text-gold-dark" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.ul
                role="listbox"
                aria-label="Preparation categories"
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-xl border border-forest/20 bg-white p-1.5 shadow-xl"
              >
                {options.map((option) => {
                  const isSelected = selectedCategory === option;
                  const label =
                    option === "All" ? "All Approved Categories" : option;
                  return (
                    <li key={option} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onClick={() => {
                          onCategoryChange(option);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                          isSelected
                            ? "bg-forest text-ivory"
                            : "text-charcoal/85 hover:bg-ivory hover:text-forest"
                        }`}
                      >
                        <span className="truncate">{label}</span>
                        {isSelected && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Result Count & Clear */}
        <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
          <span className="rounded-full border border-forest/15 bg-ivory px-3 py-1 text-xs font-semibold text-forest">
            {resultCount} {resultCount === 1 ? "item" : "items"}
          </span>
          {hasActiveFilters && (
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

"use client";

import { useMemo, useState } from "react";
import { MedicineProduct } from "@/types";
import { ProductFilters } from "./ProductFilters";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "@/components/shared/EmptyState";

interface ProductGridProps {
  products: MedicineProduct[];
}

const PAGE_SIZE = 12;

export function ProductGrid({ products }: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-8">
      <ProductFilters
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setVisibleCount(PAGE_SIZE);
        }}
        selectedCategory={selectedCategory}
        onCategoryChange={(val) => {
          setSelectedCategory(val);
          setVisibleCount(PAGE_SIZE);
        }}
        resultCount={filtered.length}
        onClear={handleClear}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching preparations found"
          description="Try adjusting your search term or selecting a different category."
          actionLabel="Clear Filters"
          onAction={handleClear}
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {visibleItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="border border-forest bg-transparent px-8 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-ivory"
              >
                Load More Preparations
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}


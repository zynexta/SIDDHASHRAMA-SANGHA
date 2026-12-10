"use client";

import { useMemo, useState } from "react";
import { CourseProgramme } from "@/types";
import { CourseFilters } from "./CourseFilters";
import { CourseCard } from "./CourseCard";
import { EmptyState } from "@/components/shared/EmptyState";

interface CourseGridProps {
  courses: CourseProgramme[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMode, setSelectedMode] = useState("All");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesMode =
        selectedMode === "All" || course.mode === selectedMode;
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.topics.some((t) => t.toLowerCase().includes(q));
      return matchesMode && matchesSearch;
    });
  }, [courses, searchQuery, selectedMode]);

  const handleClear = () => {
    setSearchQuery("");
    setSelectedMode("All");
  };

  return (
    <div className="space-y-8">
      <CourseFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedMode={selectedMode}
        onModeChange={setSelectedMode}
        resultCount={filtered.length}
        onClear={handleClear}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching programmes found"
          description="Try adjusting your search or selecting a different learning mode."
          actionLabel="Clear Filters"
          onAction={handleClear}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}


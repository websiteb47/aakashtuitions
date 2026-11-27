"use client";

import { useState } from "react";
import { COURSE_CATEGORIES } from "@/data/siteData";
import { CourseCard } from "./CourseCard";

export function CoursesClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? COURSE_CATEGORIES
      : COURSE_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="sticky top-[104px] z-30 border-b border-slate-200 bg-[#fbf9f5]/95 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
              selectedCategory === "all"
                ? "bg-[#0f2942] text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            All Programs ({COURSE_CATEGORIES.length})
          </button>
          {COURSE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                selectedCategory === category.id
                  ? "bg-amber-500 text-[#0f2942] shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {/* Course Category Sections */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="scroll-mt-40"
          >
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                  {category.badge}
                </span>
                <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0f2942] sm:text-3xl">
                  {category.title}
                </h2>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {category.subtitle}
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {category.courses.length}{" "}
                {category.courses.length === 1 ? "Program" : "Programs"}
              </span>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}


"use client";

import Image from "next/image";
import { useState } from "react";
import { GALLERY_PHOTOS, GalleryCategory, GalleryPhoto } from "@/data/siteData";
import { CloseIcon, ShieldCheckIcon } from "./Icons";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Classroom Photos",
  "Teaching Activities",
  "Faculty Photos",
  "Student Activities",
];

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeCategory === category
                  ? "bg-[#0f2942] text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
          <ShieldCheckIcon className="h-4 w-4 text-emerald-600" />
          <span>Student activity photos shared with parent permission</span>
        </div>
      </div>

      {/* Photo Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((photo) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none"
              aria-label={`View ${photo.title}`}
            >
              <Image
                src={photo.image}
                alt={photo.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#0f2942]/85 px-3 py-1 text-[11px] font-bold text-amber-300 backdrop-blur-sm">
                {photo.category}
              </span>
            </button>
            <figcaption className="p-5">
              <h2 className="text-base font-extrabold text-[#0f2942]">
                {photo.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {photo.caption}
              </p>
              {photo.permissionNote && (
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  <span>{photo.permissionNote}</span>
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0f2942] shadow hover:bg-white"
              aria-label="Close photo preview"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-slate-100">
              <Image
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 768px"
              />
            </div>
            <div className="p-6">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                {selectedPhoto.category}
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold text-[#0f2942]">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {selectedPhoto.caption}
              </p>
              {selectedPhoto.permissionNote && (
                <p className="mt-2 text-xs font-semibold text-emerald-700">
                  {selectedPhoto.permissionNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


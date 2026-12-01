import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "../data/gallery";
import { SafeImage } from "./SafeImage";

const GALLERY_FILTERS = [
  "All",
  "Coffee & Prep",
  "Cold & Desserts",
  "Café Interiors",
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

function matchesGalleryFilter(item: GalleryItem, filter: GalleryFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Coffee & Prep") {
    return item.category === "Coffee Cups" || item.category === "Coffee Preparation";
  }
  if (filter === "Cold & Desserts") {
    return (
      item.category === "Cold Coffee" ||
      item.category === "Desserts" ||
      item.category === "Food & Snacks"
    );
  }
  return item.category === "Café Interiors";
}

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = GALLERY_ITEMS.filter((item) =>
    matchesGalleryFilter(item, activeFilter)
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, visibleItems.length]);

  const activePhoto =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-[#120D0B] border-b border-[#D4A373]/12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#C89B6E] mb-2">
              Visual Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] text-balance">
              Inside the Cup & Café Mood
            </h2>
            <p className="text-sm sm:text-base text-[#B8ADA2] mt-2 max-w-xl">
              Illustrative café photography covering espresso cups, barista prep, cold coffees,
              desserts, snacks, and interiors—ready to swap with real Mud Cups photos in{" "}
              <code className="text-[#E2B887] font-mono text-xs">src/data/gallery.ts</code>.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {GALLERY_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#C89B6E] text-[#140F0C] font-semibold"
                      : "bg-[#1A1410] text-[#C2B7AB] border border-[#D4A373]/15 hover:border-[#C89B6E]/40 hover:text-[#F5EFE6]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative text-left rounded-xl overflow-hidden border border-[#D4A373]/15 bg-[#181310] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C89B6E] ${
                item.aspect === "wide" && activeFilter === "All"
                  ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]"
                  : "aspect-[4/3]"
              }`}
            >
              <SafeImage
                src={item.image}
                alt={`${item.category} — ${item.title}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F0B09]/90 via-[#0F0B09]/25 to-transparent"
              />

              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#0F0B09]/70 border border-[#D4A373]/25 flex items-center justify-center text-[#F5EFE6] opacity-85 group-hover:opacity-100 transition-opacity"
              >
                <Expand className="w-4 h-4" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-xs font-medium text-[#E2B887] mb-1">
                  {item.category}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F5EFE6]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D6CBC0] mt-1 line-clamp-2 max-w-lg">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#0A0706]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#16110E] border border-[#D4A373]/25 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D4A373]/15">
              <div>
                <p className="text-xs text-[#C89B6E]">{activePhoto.category}</p>
                <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery preview"
                className="w-10 h-10 rounded-lg border border-[#D4A373]/20 flex items-center justify-center text-[#F5EFE6] hover:bg-[#241D18] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#0F0B09]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D4A373]/15">
              <p className="text-sm text-[#C2B7AB]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="w-10 h-10 rounded-lg border border-[#D4A373]/20 flex items-center justify-center text-[#F5EFE6] hover:bg-[#241D18] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs text-[#B8ADA2] tabular-nums px-2">
                  {selectedIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next photo"
                  className="w-10 h-10 rounded-lg border border-[#D4A373]/20 flex items-center justify-center text-[#F5EFE6] hover:bg-[#241D18] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

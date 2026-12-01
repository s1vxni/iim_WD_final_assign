import { useMemo, useState } from "react";
import { Info, Minus, Plus, Search, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  SAMPLE_MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "../data/menu";
import { SafeImage } from "./SafeImage";

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  getItemQuantity: (id: string) => number;
  onOpenCart: () => void;
  cartCount: number;
}

export function MenuSection({
  onAddToCart,
  onUpdateQuantity,
  getItemQuantity,
  onOpenCart,
  cartCount,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAMPLE_MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <section id="menu" className="py-16 lg:py-24 bg-[#120D0B] border-b border-[#D4A373]/12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#C89B6E] mb-2">
              Interactive Café Menu
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] text-balance">
              Crafted Cups & Everyday Pairings
            </h2>
            <p className="text-sm sm:text-base text-[#B8ADA2] mt-2 max-w-2xl leading-relaxed">
              Filter by beverage or snack category, search by flavour, and build your order bag.
            </p>
          </div>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              className="self-start lg:self-auto px-4 py-2.5 min-h-[42px] rounded-lg border border-[#C89B6E]/40 bg-[#1E1713] hover:bg-[#2A201A] text-sm font-semibold text-[#E2B887] transition-colors cursor-pointer whitespace-nowrap"
            >
              Review Order Bag ({cartCount}) →
            </button>
          )}
        </div>

        {/* Transparent Sample Menu Notice for Business Owner & Visitors */}
        <div className="mb-8 p-4 rounded-xl bg-[#1A1410] border border-[#D4A373]/20 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#C89B6E] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#D6CBC0] leading-relaxed">
            <strong className="text-[#F5EFE6]">Sample Menu & Illustrative Prices:</strong> Items
            and ₹ prices below are editable placeholders structured around Mud Cups DLF Newtown’s
            ₹1–₹200 per-person range. The café owner can swap in final dishes and verified pricing in{" "}
            <code className="text-[#E2B887] font-mono text-xs">src/data/menu.ts</code>.
          </p>
        </div>

        {/* Search + Category Controls */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-md">
              <Search
                className="w-4 h-4 text-[#B8ADA2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, iced brew, tea, snacks..."
                aria-label="Search menu items"
                className="w-full h-11 pl-10 pr-10 rounded-lg bg-[#1A1410] border border-[#D4A373]/20 text-sm text-[#F5EFE6] placeholder:text-[#8E8277] focus:border-[#C89B6E] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded text-[#B8ADA2] hover:text-[#F5EFE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#B8ADA2] tabular-nums">
              Showing <strong className="text-[#F5EFE6]">{filteredItems.length}</strong>{" "}
              {filteredItems.length === 1 ? "item" : "items"}
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#C89B6E] text-[#140F0C] font-semibold"
                      : "bg-[#1A1410] text-[#C2B7AB] border border-[#D4A373]/15 hover:border-[#C89B6E]/40 hover:text-[#F5EFE6]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-14 px-6 text-center rounded-xl bg-[#181310] border border-[#D4A373]/15">
            <p className="font-display text-xl text-[#F5EFE6] mb-2">
              No menu items match "{searchQuery}"
            </p>
            <p className="text-sm text-[#B8ADA2] mb-6">
              Try a different keyword or reset the category filter to view all sample items.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);
              return (
                <article
                  key={item.id}
                  className="group rounded-xl bg-[#181310] border border-[#D4A373]/15 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C89B6E]/35"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#120E0B]">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-medium text-[#C89B6E]">
                          {item.category}
                        </span>
                        {item.isVeg && (
                          <span
                            className="inline-flex items-center gap-1.5 text-xs text-[#9CC69B]"
                            title="Vegetarian option"
                          >
                            <span
                              aria-hidden="true"
                              className="w-3.5 h-3.5 rounded-[3px] border border-[#5DA85C] flex items-center justify-center"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#5DA85C]" />
                            </span>
                            <span>Veg</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#F5EFE6] leading-snug">
                        {item.name}
                      </h3>

                      <p className="text-sm text-[#B8ADA2] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#D4A373]/12">
                      <div>
                        <span className="block text-[11px] text-[#9A8E82]">Sample price</span>
                        <span className="text-lg font-semibold text-[#F5EFE6] tabular-nums">
                          ₹{item.price}
                        </span>
                      </div>

                      {qty > 0 ? (
                        <div className="inline-flex items-center gap-2.5 rounded-lg bg-[#241D18] border border-[#C89B6E]/40 px-2.5 py-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center rounded text-[#F5EFE6] hover:bg-[#322821] transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-semibold text-[#F5EFE6] tabular-nums min-w-[20px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-8 h-8 flex items-center justify-center rounded text-[#F5EFE6] hover:bg-[#322821] transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

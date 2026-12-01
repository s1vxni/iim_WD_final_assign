import { ArrowRight, Clock, Coffee, ExternalLink, MapPin, Minus, Plus, Star, Utensils } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";
import { CAFE_IMAGES, SAMPLE_MENU_ITEMS, type MenuItem } from "../data/menu";
import { SafeImage } from "./SafeImage";

interface HeroSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  getItemQuantity: (id: string) => number;
}

export function HeroSection({
  onAddToCart,
  onUpdateQuantity,
  getItemQuantity,
}: HeroSectionProps) {
  const featuredItems = SAMPLE_MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <section id="home" className="relative overflow-hidden border-b border-[#D4A373]/12">
      {/* Subtle espresso radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(200,155,110,0.11)_0%,rgba(15,11,9,0)_68%)]"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C89B6E] mb-4">
              {BUSINESS_INFO.name} · {BUSINESS_INFO.localityShort}
            </p>

            <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-[#F5EFE6] text-balance mb-5">
              Your Everyday <span className="text-[#C89B6E]">Coffee Escape.</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#C2B7AB] max-w-xl mb-8">
              Set along Nyanapahalli Main Road in DLF Newtown, Mud Cups is a calm neighbourhood
              café built for unhurried mornings, afternoon cold coffees, and warm evening catch-ups.
              Enjoy dine-in seating, quick takeaway, or online delivery—crafted around honest{" "}
              <span className="text-[#F5EFE6] font-medium">{BUSINESS_INFO.priceRange}</span>{" "}
              everyday pricing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-9">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg border border-[#D4A373]/30 bg-[#1B1613] hover:border-[#C89B6E] hover:bg-[#241D18] text-[#F5EFE6] font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#C89B6E]" aria-hidden="true" />
                <span>Visit Us</span>
              </a>
            </div>

            {/* Verified Unboxed Metadata Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 border-t border-[#D4A373]/15 text-xs sm:text-sm text-[#B8ADA2]">
              <span className="inline-flex items-center gap-1.5 text-[#F5EFE6] font-medium">
                <Star className="w-4 h-4 text-[#E2B887] fill-[#E2B887]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS_INFO.rating}</span>
                <span className="text-[#B8ADA2] font-normal">
                  ({BUSINESS_INFO.reviewCount} Google reviews)
                </span>
              </span>
              <span aria-hidden="true" className="text-[#D4A373]/40">
                ·
              </span>
              <span className="tabular-nums">{BUSINESS_INFO.priceRange}</span>
              <span aria-hidden="true" className="text-[#D4A373]/40">
                ·
              </span>
              <span>{BUSINESS_INFO.services.join(" / ")}</span>
            </div>
          </div>

          {/* Right Hero Photography Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#D4A373]/20 bg-[#18120E] min-h-[320px] lg:min-h-[460px]">
              <SafeImage
                src={CAFE_IMAGES.heroCup}
                alt="Freshly brewed espresso in a dark matte ceramic cup at Mud Cups DLF Newtown"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F0B09]/85 via-[#0F0B09]/20 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#E2B887] mb-1">
                    {BUSINESS_INFO.type}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#F5EFE6]">
                    25, Nyanapahalli Main Rd, DLF Newtown
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#D6CBC0] tabular-nums">
                  Mon: {BUSINESS_INFO.hours.mondayOpen} · Closes {BUSINESS_INFO.hours.closingTime}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Card Featured Sample Menu Row (Echoing the dark showcase reference) */}
        <div className="mt-14 lg:mt-18">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                Featured Sample Selections
              </h2>
              <p className="text-sm text-[#B8ADA2] mt-1">
                Sample café favourites for preview — easily customizable in the menu data.
              </p>
            </div>
            <a
              href="#menu"
              className="text-sm font-semibold text-[#C89B6E] hover:text-[#E2B887] transition-colors whitespace-nowrap"
            >
              Browse full sample menu →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredItems.map((item) => {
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
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#C89B6E] mb-1">{item.category}</p>
                      <h3 className="font-display text-lg font-semibold text-[#F5EFE6] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#B8ADA2] mt-1.5 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#D4A373]/10">
                      <span className="text-base font-semibold text-[#F5EFE6] tabular-nums">
                        ₹{item.price}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center gap-2 rounded-lg bg-[#241D18] border border-[#C89B6E]/35 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center rounded text-[#F5EFE6] hover:bg-[#322821] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-semibold tabular-nums min-w-[16px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center rounded text-[#F5EFE6] hover:bg-[#322821] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="px-3.5 py-2 min-h-[36px] rounded-lg border border-[#D4A373]/25 bg-[#221B17] hover:bg-[#C89B6E] hover:text-[#140F0C] hover:border-[#C89B6E] text-xs font-semibold text-[#F5EFE6] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Short Cafe Intro, Why Choose Mud Cups & Verified Google Rating */}
        <div className="mt-16 pt-12 border-t border-[#D4A373]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-[#181310] border border-[#D4A373]/12">
              <Coffee className="w-5 h-5 text-[#C89B6E] mb-3" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#F5EFE6] mb-1.5">
                Neighbourhood Accessibility
              </h3>
              <p className="text-sm text-[#B8ADA2] leading-relaxed">
                Conveniently positioned in DLF Newtown, Akshayanagar for daily coffee runs and
                relaxed meetups.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#181310] border border-[#D4A373]/12">
              <Utensils className="w-5 h-5 text-[#C89B6E] mb-3" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#F5EFE6] mb-1.5">
                Dine-In, Takeaway & Delivery
              </h3>
              <p className="text-sm text-[#B8ADA2] leading-relaxed">
                Sit down for a quiet break, grab a cup on your commute, or order to your door.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#181310] border border-[#D4A373]/12">
              <Clock className="w-5 h-5 text-[#C89B6E] mb-3" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#F5EFE6] mb-1.5">
                Approachable Everyday Pricing
              </h3>
              <p className="text-sm text-[#B8ADA2] leading-relaxed">
                Accessible ₹1–₹200 per-person range designed for an everyday café habit.
              </p>
            </div>
          </div>

          {/* Verified Google Rating Highlight Card (no fabricated quotes) */}
          <div className="lg:col-span-4 p-6 rounded-xl bg-[#1B1511] border border-[#C89B6E]/25 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#C89B6E] mb-2">
                Google Maps Rating Summary
              </p>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-4xl font-bold text-[#F5EFE6] tabular-nums">
                  {BUSINESS_INFO.rating}
                </span>
                <div className="flex items-center gap-1" aria-label="4.2 out of 5 stars">
                  {[1, 2, 3, 4].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 text-[#E2B887] fill-[#E2B887]"
                      aria-hidden="true"
                    />
                  ))}
                  <Star className="w-4 h-4 text-[#E2B887]/50 fill-[#E2B887]/35" aria-hidden="true" />
                </div>
              </div>
              <p className="text-sm text-[#C2B7AB] leading-relaxed">
                Rated <strong className="text-[#F5EFE6]">{BUSINESS_INFO.rating} stars</strong>{" "}
                across <strong className="text-[#F5EFE6] tabular-nums">{BUSINESS_INFO.reviewCount}</strong>{" "}
                reviews on Google Maps for {BUSINESS_INFO.name}.
              </p>
            </div>

            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C89B6E] hover:text-[#E2B887] transition-colors"
            >
              <span>Read verified reviews on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

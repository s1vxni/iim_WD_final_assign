import { ExternalLink, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-[#0B0807] border-t border-[#D4A373]/15">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandMark />
            <p className="text-sm text-[#B8ADA2] leading-relaxed max-w-sm">
              {BUSINESS_INFO.name} is a neighbourhood coffee shop in Akshayanagar, Bengaluru serving
              dine-in, takeaway, and delivery options in the {BUSINESS_INFO.priceRange} range.
            </p>
            <p className="text-xs text-[#9A8E82]">
              Google Maps Rating: {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount} reviews)
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F5EFE6]">Navigation</h3>
            <ul className="space-y-2 text-sm text-[#B8ADA2]">
              <li>
                <a href="#home" className="hover:text-[#C89B6E] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C89B6E] transition-colors">
                  Sample Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C89B6E] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C89B6E] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C89B6E] transition-colors">
                  Contact & Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F5EFE6]">Visit & Call</h3>
            <div className="space-y-2.5 text-sm text-[#B8ADA2]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C89B6E] shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C89B6E] shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#F5EFE6] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#9A8E82] tabular-nums">
                Monday: {BUSINESS_INFO.hours.mondayOpen} · Closes{" "}
                {BUSINESS_INFO.hours.closingTime}
              </p>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C89B6E] hover:underline pt-1"
              >
                <span>Directions on Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#D4A373]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8E8277]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>
            Sample menu items & gallery photos are editable placeholders for café owner review.
          </p>
        </div>
      </div>
    </footer>
  );
}

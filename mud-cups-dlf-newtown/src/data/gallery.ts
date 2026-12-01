import { CAFE_IMAGES } from "./menu";

/**
 * GALLERY ITEMS — EASY TO REPLACE
 * Replace image paths with actual photographs from Mud Cups DLF Newtown
 * in src/data/gallery.ts at any time.
 */
export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Coffee Cups"
    | "Coffee Preparation"
    | "Café Interiors"
    | "Cold Coffee"
    | "Desserts"
    | "Food & Snacks";
  caption: string;
  image: string;
  aspect: "wide" | "standard";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-interiors",
    title: "Evening Café Warmth",
    category: "Café Interiors",
    caption:
      "Warm pendant lighting, dark timber tables, and a relaxed neighbourhood atmosphere for catching up or working.",
    image: CAFE_IMAGES.cafeInterior,
    aspect: "wide",
  },
  {
    id: "gal-coffee-cups",
    title: "Freshly Pulled Espresso",
    category: "Coffee Cups",
    caption:
      "Dark ceramic cups filled with rich crema—crafted for everyday morning starts and unhurried pauses.",
    image: CAFE_IMAGES.heroCup,
    aspect: "standard",
  },
  {
    id: "gal-prep",
    title: "Precision Milk Pour",
    category: "Coffee Preparation",
    caption:
      "Silky textured milk poured steadily over fresh espresso shots at the brew bar.",
    image: CAFE_IMAGES.baristaPrep,
    aspect: "standard",
  },
  {
    id: "gal-cold-coffee",
    title: "Chilled Cold Brew & Iced Blends",
    category: "Cold Coffee",
    caption:
      "Tall chilled glasses built for warm Bengaluru afternoons—refreshing, smooth, and crisp.",
    image: CAFE_IMAGES.coldCoffee,
    aspect: "standard",
  },
  {
    id: "gal-signature",
    title: "Espresso Tiramisu & Dark Cookie",
    category: "Desserts",
    caption:
      "Chilled espresso tiramisu dusted with dark cocoa paired with a warm sea-salt chocolate cookie.",
    image: CAFE_IMAGES.tiramisuDessert,
    aspect: "standard",
  },
  {
    id: "gal-bakery",
    title: "Fresh Bakery & Chocolate Pairings",
    category: "Food & Snacks",
    caption:
      "Flaky butter croissants and warm dark chocolate brownies plated alongside a hot brew.",
    image: CAFE_IMAGES.bakeryDesserts,
    aspect: "wide",
  },
];

/**
 * SAMPLE MENU CATALOG — EDITABLE TEMPLATE
 *
 * IMPORTANT: The items and ₹ prices below are clearly marked sample entries
 * styled within Mud Cups DLF Newtown's ₹1–₹200 per-person range.
 * Replace names, descriptions, prices, and image paths in this file with
 * Mud Cups' verified in-store menu whenever ready.
 */

export const MENU_CATEGORIES = [
  "All",
  "Hot Coffee",
  "Cold Coffee",
  "Signature Coffee",
  "Tea and Other Beverages",
  "Refreshers",
  "Snacks and Bakery",
  "Desserts",
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  description: string;
  price: number;
  isVeg: boolean;
  image: string;
  featured?: boolean;
}

// Prefixes the site's base path so images work on both Vercel ("/") and GitHub Pages ("/iim_WD_final_assign/")
const img = (file: string) => `${import.meta.env.BASE_URL}src/assets/images/${file}`;

export const CAFE_IMAGES = {
  heroCup: img("hero_coffee_cup_1795970240999.jpg"),
  baristaPrep: img("barista_coffee_prep_1795970241196.jpg"),
  blackAmericano: img("menu_black_americano_1795974517261.jpg"),
  coldCoffee: img("iced_cold_coffee_1795970241641.jpg"),
  slowColdBrew: img("menu_slow_cold_brew_1795974374355.jpg"),
  icedCaramelLatte: img("menu_iced_caramel_latte_1795974518015.jpg"),
  signatureMocha: img("signature_mocha_latte_1795970241825.jpg"),
  hazelnutBreve: img("menu_hazelnut_breve_1795974375013.jpg"),
  jaggeryFilter: img("menu_jaggery_filter_1795974518352.jpg"),
  masalaChai: img("menu_masala_chai_1795974374967.jpg"),
  hotChocolate: img("menu_hot_chocolate_1795974519072.jpg"),
  jasmineGreenTea: "art:jasmine-tea",
  citrusRefresher: img("menu_citrus_refresher_1795974375843.jpg"),
  lemonMintCooler: img("menu_lemon_mint_cooler_1795974518755.jpg"),
  espressoTonic: "art:espresso-tonic",
  croissantOnly: img("menu_croissant_isolated.jpg"),
  grilledPanini: img("menu_grilled_panini_1795974375921.jpg"),
  paneerPuff: img("menu_puff_pastry_1795974519951.jpg"),
  brownieOnly: img("menu_brownie_isolated.jpg"),
  tiramisuOnly: img("menu_tiramisu_isolated.jpg"),
  cookieOnly: img("menu_cookie_isolated.jpg"),
  bakeryDesserts: img("bakery_snacks_desserts_1795970242408.jpg"),
  tiramisuDessert: img("menu_tiramisu_dessert_1795974376513.jpg"),
  cafeInterior: img("cafe_interior_lounge_1795970242823.jpg"),
} as const;

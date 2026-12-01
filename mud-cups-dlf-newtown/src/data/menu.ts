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

export const CAFE_IMAGES = {
  heroCup: "/src/assets/images/hero_coffee_cup_1795970240999.jpg",
  baristaPrep: "/src/assets/images/barista_coffee_prep_1795970241196.jpg",
  blackAmericano: "/src/assets/images/menu_black_americano_1795974517261.jpg",
  coldCoffee: "/src/assets/images/iced_cold_coffee_1795970241641.jpg",
  slowColdBrew: "/src/assets/images/menu_slow_cold_brew_1795974374355.jpg",
  icedCaramelLatte: "/src/assets/images/menu_iced_caramel_latte_1795974518015.jpg",
  signatureMocha: "/src/assets/images/signature_mocha_latte_1795970241825.jpg",
  hazelnutBreve: "/src/assets/images/menu_hazelnut_breve_1795974375013.jpg",
  jaggeryFilter: "/src/assets/images/menu_jaggery_filter_1795974518352.jpg",
  masalaChai: "/src/assets/images/menu_masala_chai_1795974374967.jpg",
  hotChocolate: "/src/assets/images/menu_hot_chocolate_1795974519072.jpg",
  jasmineGreenTea: "art:jasmine-tea",
  citrusRefresher: "/src/assets/images/menu_citrus_refresher_1795974375843.jpg",
  lemonMintCooler: "/src/assets/images/menu_lemon_mint_cooler_1795974518755.jpg",
  espressoTonic: "art:espresso-tonic",
  croissantOnly: "/src/assets/images/menu_croissant_isolated.jpg",
  grilledPanini: "/src/assets/images/menu_grilled_panini_1795974375921.jpg",
  paneerPuff: "/src/assets/images/menu_puff_pastry_1795974519951.jpg",
  brownieOnly: "/src/assets/images/menu_brownie_isolated.jpg",
  tiramisuOnly: "/src/assets/images/menu_tiramisu_isolated.jpg",
  cookieOnly: "/src/assets/images/menu_cookie_isolated.jpg",
  bakeryDesserts: "/src/assets/images/bakery_snacks_desserts_1795970242408.jpg",
  tiramisuDessert: "/src/assets/images/menu_tiramisu_dessert_1795974376513.jpg",
  cafeInterior: "/src/assets/images/cafe_interior_lounge_1795970242823.jpg",
} as const;

export const SAMPLE_MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  {
    id: "hc-classic-espresso",
    name: "Classic House Espresso",
    category: "Hot Coffee",
    description:
      "Rich double-shot extraction with a velvety golden crema and warm roasted cocoa notes.",
    price: 90,
    isVeg: true,
    image: CAFE_IMAGES.heroCup,
    featured: true,
  },
  {
    id: "hc-velvet-cappuccino",
    name: "Velvet Cappuccino",
    category: "Hot Coffee",
    description:
      "Balanced espresso poured beneath steamed milk and a thick microfoam cap.",
    price: 130,
    isVeg: true,
    image: CAFE_IMAGES.baristaPrep,
  },
  {
    id: "hc-cafe-americano",
    name: "Black Coffee / Americano",
    category: "Hot Coffee",
    description:
      "Clean, aromatic black coffee crafted from freshly ground beans and hot water.",
    price: 100,
    isVeg: true,
    image: CAFE_IMAGES.blackAmericano,
  },

  // Cold Coffee
  {
    id: "cc-classic-iced-coffee",
    name: "Classic Cold Coffee",
    category: "Cold Coffee",
    description:
      "Chilled espresso blended smooth with cold milk and lightly sweetened ice.",
    price: 140,
    isVeg: true,
    image: CAFE_IMAGES.coldCoffee,
    featured: true,
  },
  {
    id: "cc-slow-cold-brew",
    name: "Slow-Steeped Cold Brew",
    category: "Cold Coffee",
    description:
      "Overnight chilled extraction served over clear ice with low acidity and crisp finish.",
    price: 150,
    isVeg: true,
    image: CAFE_IMAGES.slowColdBrew,
  },
  {
    id: "cc-iced-caramel-latte",
    name: "Iced Caramel Latte",
    category: "Cold Coffee",
    description:
      "Double espresso layered over chilled milk, ice cubes, and golden caramel drizzle.",
    price: 165,
    isVeg: true,
    image: CAFE_IMAGES.icedCaramelLatte,
  },

  // Signature Coffee
  {
    id: "sc-dark-cocoa-mocha",
    name: "Dark Cocoa Signature Mocha",
    category: "Signature Coffee",
    description:
      "House espresso folded into melted dark cocoa and silky steamed milk.",
    price: 170,
    isVeg: true,
    image: CAFE_IMAGES.signatureMocha,
    featured: true,
  },
  {
    id: "sc-hazelnut-roast-latte",
    name: "Roasted Hazelnut Breve",
    category: "Signature Coffee",
    description:
      "Creamy espresso infused with toasted hazelnut aroma and golden caramel drizzle.",
    price: 180,
    isVeg: true,
    image: CAFE_IMAGES.hazelnutBreve,
  },
  {
    id: "sc-spiced-jaggery-filter",
    name: "Bengaluru Jaggery Espresso",
    category: "Signature Coffee",
    description:
      "Warm South Indian roast notes softened with unrefined cane jaggery in a brass davara.",
    price: 155,
    isVeg: true,
    image: CAFE_IMAGES.jaggeryFilter,
  },

  // Tea and Other Beverages
  {
    id: "tb-masala-chai",
    name: "Spiced Masala Chai",
    category: "Tea and Other Beverages",
    description:
      "Assam tea simmered with crushed cardamom, ginger, and comforting whole spices.",
    price: 70,
    isVeg: true,
    image: CAFE_IMAGES.masalaChai,
  },
  {
    id: "tb-hot-chocolate",
    name: "Classic Dark Hot Chocolate",
    category: "Tea and Other Beverages",
    description:
      "Warm, comforting cup of melted dark chocolate whisked into frothy milk.",
    price: 150,
    isVeg: true,
    image: CAFE_IMAGES.hotChocolate,
  },
  {
    id: "tb-green-jasmine-tea",
    name: "Warm Jasmine Green Tea",
    category: "Tea and Other Beverages",
    description:
      "Delicate whole-leaf green tea steeped lightly for a calm, floral finish.",
    price: 85,
    isVeg: true,
    image: CAFE_IMAGES.jasmineGreenTea,
  },

  // Refreshers
  {
    id: "rf-peach-iced-tea",
    name: "Chilled Peach Iced Tea",
    category: "Refreshers",
    description:
      "Crisp brewed black tea shaken over ice with bright orchard peach notes.",
    price: 120,
    isVeg: true,
    image: CAFE_IMAGES.citrusRefresher,
  },
  {
    id: "rf-lemon-mint-cooler",
    name: "Sparkling Lemon Mint Cooler",
    category: "Refreshers",
    description:
      "Fresh-pressed lemon juice, garden mint leaves, and chilled sparkling water.",
    price: 110,
    isVeg: true,
    image: CAFE_IMAGES.lemonMintCooler,
  },
  {
    id: "rf-cold-brew-tonic",
    name: "Citrus Espresso Tonic",
    category: "Refreshers",
    description:
      "Bright espresso floated gently over chilled tonic water and citrus zest.",
    price: 160,
    isVeg: true,
    image: CAFE_IMAGES.espressoTonic,
  },

  // Snacks and Bakery
  {
    id: "sb-butter-croissant",
    name: "Warm Flaky Butter Croissant",
    category: "Snacks and Bakery",
    description:
      "Golden laminated pastry baked crisp outside and tender inside—ideal with espresso.",
    price: 125,
    isVeg: true,
    image: CAFE_IMAGES.croissantOnly,
    featured: true,
  },
  {
    id: "sb-garlic-herb-toast",
    name: "Toasted Garlic Herb Panini",
    category: "Snacks and Bakery",
    description:
      "Warm pressed café sandwich layered with herbed butter and melted cheese.",
    price: 160,
    isVeg: true,
    image: CAFE_IMAGES.grilledPanini,
  },
  {
    id: "sb-spiced-paneer-puff",
    name: "Café Spiced Puff Pastry",
    category: "Snacks and Bakery",
    description:
      "Crisp golden pastry pocket filled with savoury spiced cottage cheese.",
    price: 95,
    isVeg: true,
    image: CAFE_IMAGES.paneerPuff,
  },

  // Desserts
  {
    id: "ds-fudge-brownie",
    name: "Warm Dark Chocolate Brownie",
    category: "Desserts",
    description:
      "Dense, fudgy dark chocolate square with a crisp crackled top and sea salt pinch.",
    price: 140,
    isVeg: true,
    image: CAFE_IMAGES.brownieOnly,
  },
  {
    id: "ds-espresso-tiramisu-cup",
    name: "Coffee Cream Tiramisu Cup",
    category: "Desserts",
    description:
      "Chilled espresso-soaked sponge layered with light mascarpone cream and cocoa.",
    price: 185,
    isVeg: true,
    image: CAFE_IMAGES.tiramisuOnly,
  },
  {
    id: "ds-cinnamon-choco-cookie",
    name: "Chunky Chocolate Cookie",
    category: "Desserts",
    description:
      "Soft-baked cookie studded with dark chocolate chunks and warm brown butter.",
    price: 80,
    isVeg: true,
    image: CAFE_IMAGES.cookieOnly,
  },
];

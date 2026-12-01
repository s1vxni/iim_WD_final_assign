/**
 * BUSINESS INFORMATION — SINGLE SOURCE OF TRUTH
 * Update address, phone, opening hours, rating, or service availability here.
 */
export interface BusinessInfo {
  name: string;
  shortName: string;
  type: string;
  address: string;
  localityShort: string;
  phoneDisplay: string;
  phoneHref: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  services: string[];
  hours: {
    mondayOpen: string;
    closingTime: string;
    summary: string;
    ownerNote: string;
  };
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
}

export const BUSINESS_INFO: BusinessInfo = {
  name: "Mud Cups DLF Newtown",
  shortName: "Mud Cups",
  type: "Coffee Shop / Café",
  address:
    "25, Nyanapahalli Main Rd, DLF Newtown, Akshayanagar, Bengaluru, Karnataka 560114, India",
  localityShort: "DLF Newtown · Akshayanagar, Bengaluru",
  phoneDisplay: "090366 26908",
  phoneHref: "tel:+919036626908",
  rating: 4.2,
  reviewCount: 979,
  priceRange: "₹1–₹200 per person",
  services: ["Dine-in", "Takeaway", "Online ordering / delivery"],
  hours: {
    mondayOpen: "8:30 AM onwards",
    closingTime: "10:30 PM",
    summary: "Opens 8:30 AM onwards (Monday listed) · Closes 10:30 PM",
    ownerNote:
      "Hours reflect the Google Maps listing (Monday 8:30 AM onwards, closing 10:30 PM). Update src/data/business.ts if specific day schedules differ.",
  },
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mud+Cups+25+Nyanapahalli+Main+Rd+DLF+Newtown+Akshayanagar+Bengaluru+560114",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=25,%20Nyanapahalli%20Main%20Rd,%20DLF%20Newtown,%20Akshayanagar,%20Bengaluru,%20Karnataka%20560114&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

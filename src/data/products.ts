/**
 * Centralised product data.
 *
 * To add or update a product, edit this file only:
 *  1. drop the processed image in /public/images/products/<slug>.webp (1200x900, transparent)
 *  2. add an entry to PRODUCTS below
 * Cards, the catalogue page, detail pages, the sitemap and the footer all read from here.
 *
 * Source of truth for every figure: "All Drones Catalogue 2026" (page noted per product).
 * Marketing names for the FPV and training platforms follow the official website
 * (the catalogue titles them "FPV Series" and "Training Drones").
 */

export type CategoryId = "agriculture" | "fpv" | "uluka" | "gaja" | "other" | "systems";

export interface Category {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: readonly Category[] = [
  { id: "agriculture", label: "Agriculture" },
  { id: "fpv", label: "FPV Series" },
  { id: "uluka", label: "Uluka Series" },
  { id: "gaja", label: "Gaja Series" },
  { id: "other", label: "Other Platforms" },
  { id: "systems", label: "Additional Systems" },
];

export interface SpecItem {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  /** Short platform descriptor, e.g. "Surveillance Multirotor". */
  type: string;
  /** One or two sentences, catalogue-sourced. */
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
  /** Catalogue page number the photograph and specifications come from. */
  cataloguePage: number;
  /** Exactly 2-3 items shown on cards. */
  highlights: SpecItem[];
  /** Full specification table. */
  specs: SpecItem[];
  /** "Compatible payloads" block (catalogue wording). */
  payloads?: string[];
  features?: string[];
  applications?: string[];
  badges?: string[];
  certification?: string;
}

const img = (slug: string, alt: string) => ({
  src: `/images/products/${slug}.webp`,
  alt,
  width: 1200,
  height: 900,
});

export const PRODUCTS: readonly Product[] = [
  {
    slug: "syena-h10i",
    name: "SYENA-H10i",
    category: "agriculture",
    type: "Type-Certified Spraying UAV",
    summary:
      "Our flagship agri-drone. A DGCA Type Certified spraying UAV with GPS autonomous spraying, terrain radar for uneven fields and obstacle detection sensors.",
    image: img("syena-h10i", "THANOS SYENA-H10i agricultural spraying drone with 10 litre tank"),
    cataloguePage: 3,
    highlights: [
      { label: "Spray tank", value: "10 L" },
      { label: "Flight time", value: "22+ min" },
      { label: "All-up weight", value: "30.3 kg" },
    ],
    specs: [
      { label: "Spray tank capacity", value: "10 Liters" },
      { label: "All-up weight", value: "30.3 Kg" },
      { label: "Battery", value: "25,200 mAh Lithium-ion" },
      { label: "Flight time", value: "22+ Minutes" },
      { label: "Charging time", value: "60 Minutes" },
      { label: "Speed", value: "Up to 10 m/s (recommended 5 m/s)" },
      { label: "Flight modes", value: "Manual + Autonomous" },
      { label: "Body / chassis", value: "Carbon Fiber and Aerospace-grade Aluminum" },
      { label: "Recommended spraying conditions", value: "Up to 30°C, winds up to 5 km/h" },
    ],
    features: [
      "GPS for autonomous spraying",
      "Front & back obstacle detection sensors",
      "Terrain radar for uneven fields",
      "Live video feed camera",
      "Radio with in-built screen & 4G SIM slot",
    ],
    badges: ["DGCA Type Certified", "Designed & Built in India", "Advanced Technology", "Low Maintenance"],
    certification: "DGCA Type Certified",
  },
  {
    slug: "fpv-micro-type-1",
    name: "Micro FPV – Type 1",
    category: "fpv",
    type: "Micro FPV UAV",
    summary: "Small, high-speed first-person-view platform with live video feed, from the THANOS FPV Series.",
    image: img("fpv-micro-type-1", "THANOS Micro FPV Type 1 quadcopter with orange propellers"),
    cataloguePage: 5,
    highlights: [
      { label: "All-up weight", value: "1.2 kg" },
      { label: "Max speed", value: "50 m/s" },
      { label: "Payload", value: "Up to 1 kg" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "1.2 Kg" },
      { label: "Dimensions", value: "350 x 360 x 52 mm" },
      { label: "Flight time", value: "Up to 20 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "50 m/s" },
      { label: "Payload capacity", value: "Up to 1 Kg" },
      { label: "Video", value: "Live video feed" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "fpv-micro-type-2",
    name: "Micro FPV – Type 2",
    category: "fpv",
    type: "Compact FPV UAV",
    summary: "Compact first-person-view multirotor from the THANOS FPV Series, with live video feed.",
    image: img("fpv-micro-type-2", "THANOS Micro FPV Type 2 compact multirotor with cylindrical body"),
    cataloguePage: 5,
    highlights: [
      { label: "All-up weight", value: "600 g" },
      { label: "Max speed", value: "30 m/s" },
      { label: "Payload", value: "Up to 150 g" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "600 g" },
      { label: "Dimensions", value: "282 x 282 x 150 mm" },
      { label: "Flight time", value: "Up to 20 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "30 m/s" },
      { label: "Payload capacity", value: "Up to 150 g" },
      { label: "Video", value: "Live video feed" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "uluka-x5",
    name: "Uluka-X5",
    category: "uluka",
    type: "Surveillance Multirotor",
    summary:
      "A 12 kg surveillance multirotor with up to 40 minutes of flight time and a payload capacity of up to 4 kg.",
    image: img("uluka-x5", "THANOS Uluka-X5 camouflage surveillance multirotor"),
    cataloguePage: 6,
    highlights: [
      { label: "Payload", value: "Up to 4 kg" },
      { label: "Flight time", value: "Up to 40 min" },
      { label: "Max range", value: "10 km" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "12 Kg" },
      { label: "Dimensions", value: "1360 x 1360 x 580 mm" },
      { label: "Flight time", value: "Up to 40 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "16 m/s" },
      { label: "Payload capacity", value: "Up to 4 Kg" },
    ],
    payloads: [
      "Day camera: up to 30X optical zoom, 8 MP resolution, 4K recording",
      "Thermal camera: up to 640x512 resolution",
      "Payloads up to 4 Kg",
      "Public announcement system",
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "uluka-x3",
    name: "Uluka-X3",
    category: "uluka",
    type: "Compact Surveillance UAV",
    summary: "A compact 4 kg surveillance UAV with up to 40 minutes of flight time and up to 1 kg payload capacity.",
    image: img("uluka-x3", "THANOS Uluka-X3 compact surveillance quadcopter"),
    cataloguePage: 6,
    highlights: [
      { label: "Payload", value: "Up to 1 kg" },
      { label: "Flight time", value: "Up to 40 min" },
      { label: "Max range", value: "10 km" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "4 Kg" },
      { label: "Dimensions", value: "940 x 940 x 220 mm" },
      { label: "Flight time", value: "Up to 40 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "16 m/s" },
      { label: "Payload capacity", value: "Up to 1 Kg" },
    ],
    payloads: [
      "Day camera: up to 30X optical zoom, 8 MP resolution, 4K recording",
      "Thermal camera: up to 640x512 resolution",
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "gaja-30",
    name: "Gaja-30",
    category: "gaja",
    type: "Heavy-Lift Multirotor",
    summary: "A heavy-lift multirotor with 90 kg all-up weight and a payload capacity of up to 30 kg.",
    image: img("gaja-30", "THANOS Gaja-30 heavy-lift hexacopter"),
    cataloguePage: 7,
    highlights: [
      { label: "Payload", value: "Up to 30 kg" },
      { label: "Flight time", value: "Up to 40 min" },
      { label: "All-up weight", value: "90 kg" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "90 Kg" },
      { label: "Dimensions", value: "3857 x 3504 x 1200 mm" },
      { label: "Flight time", value: "Up to 40 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "20 m/s" },
      { label: "Payload capacity", value: "Up to 30 Kg" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "gaja-20",
    name: "Gaja-20",
    category: "gaja",
    type: "Heavy-Lift Multirotor",
    summary: "A 54 kg heavy-lift multirotor with up to 30 minutes of flight time and up to 20 kg payload capacity.",
    image: img("gaja-20", "THANOS Gaja-20 heavy-lift hexacopter"),
    cataloguePage: 7,
    highlights: [
      { label: "Payload", value: "Up to 20 kg" },
      { label: "Flight time", value: "Up to 30 min" },
      { label: "All-up weight", value: "54 kg" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "54 Kg" },
      { label: "Dimensions", value: "2560 x 2813 x 850 mm" },
      { label: "Flight time", value: "Up to 30 Minutes" },
      { label: "Max range", value: "10 Km" },
      { label: "Max speed", value: "20 m/s" },
      { label: "Payload capacity", value: "Up to 20 Kg" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "hybrid-vtol-fixed-wing",
    name: "Hybrid VTOL Fixed Wing Drone",
    category: "other",
    type: "Hybrid VTOL Platform",
    summary:
      "A carbon-fibre hybrid VTOL fixed-wing platform operating as an autonomous unmanned aircraft system, with up to 2 hours of flight time.",
    image: img("hybrid-vtol-fixed-wing", "THANOS Hybrid VTOL fixed wing drone"),
    cataloguePage: 8,
    highlights: [
      { label: "Flight time", value: "Up to 2 hours" },
      { label: "Max range", value: "Up to 20 km" },
      { label: "Payload", value: "Up to 5 kg" },
    ],
    specs: [
      { label: "Drone type", value: "Hybrid VTOL Fixed Wing Drone" },
      { label: "All-up weight (AUW)", value: "25 Kg" },
      { label: "Max flight time", value: "Up to 2 Hours" },
      { label: "Max range", value: "Up to 20 Km" },
      { label: "Max payload capacity", value: "Up to 5 Kg" },
      { label: "Max altitude", value: "5000 m" },
      { label: "Body material", value: "Carbon Fiber" },
      { label: "Operation mode", value: "Autonomous Unmanned Aircraft System" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "aja",
    name: "AJA",
    category: "other",
    type: "Man-Portable High-Endurance UAV",
    summary:
      "A compact, high-endurance, man-portable multi-copter: a tactical UAV system for day & night surveillance with up to 75 minutes of flight time.",
    image: img("aja", "THANOS AJA compact high endurance man-portable multicopter"),
    cataloguePage: 9,
    highlights: [
      { label: "Flight time", value: "Up to 75 min" },
      { label: "Payload", value: "Up to 1 kg" },
      { label: "All-up weight", value: "8.5 kg" },
    ],
    specs: [
      { label: "All-up weight (AUW)", value: "8.5 Kg" },
      { label: "Dimensions", value: "1350 x 1350 x 260 mm" },
      { label: "Flight time", value: "Up to 75 Minutes" },
      { label: "Max range", value: "10 km" },
      { label: "Max speed", value: "16 m/s" },
      { label: "Payload capacity", value: "Up to 1 Kg" },
      { label: "Portability", value: "Man-portable" },
    ],
    payloads: [
      "Day camera: up to 30X optical zoom, 8 MP resolution, 4K recording",
      "Thermal camera: up to 640x512 resolution",
    ],
    badges: ["Designed & Built in India", "Tactical UAV System", "Day & Night Surveillance"],
  },
  {
    slug: "thanos-gcs",
    name: "THANOS GCS",
    category: "systems",
    type: "Ground Control Station",
    summary:
      "A compact ground control station for UAV control. It handles telemetry, mission control and real-time video streaming.",
    image: img("thanos-gcs", "THANOS GCS portable ground control station in a rugged case"),
    cataloguePage: 10,
    highlights: [
      { label: "Processor", value: "Up to Intel i7" },
      { label: "Memory", value: "Up to 16 GB RAM" },
      { label: "Display", value: "Up to 4K" },
    ],
    specs: [
      { label: "Performance", value: "Up to Intel i7 processor, up to 16GB RAM, up to 2TB SSD" },
      { label: "Display", value: "Up to 4K display with single or dual screen option" },
      { label: "Features", value: "Run telemetry, FPV feed & diagnostics simultaneously" },
      { label: "Connectivity", value: "Ethernet, Wi-Fi, Bluetooth + supports RF & IP-based communication" },
      { label: "Compatibility", value: "Works with OpenHD, Microhard, Doodle Labs, etc." },
      { label: "Portability", value: "Lightweight, low power consumption" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "unmanned-surface-vehicle",
    name: "Unmanned Surface Vehicle",
    category: "systems",
    type: "Unmanned Surface Vehicle",
    summary: "An unmanned surface vehicle with a payload capacity of up to 450 kg and endurance of up to 120 minutes.",
    image: img("unmanned-surface-vehicle", "THANOS unmanned surface vehicle inflatable boat with electric motor"),
    cataloguePage: 11,
    highlights: [
      { label: "Payload", value: "Up to 450 kg" },
      { label: "Endurance", value: "Up to 120 min" },
      { label: "Max range", value: "Up to 15 km" },
    ],
    specs: [
      { label: "Maximum weight", value: "Up to 500 Kg" },
      { label: "Endurance", value: "Up to 120 Minutes" },
      { label: "Max range", value: "Up to 15 Km" },
      { label: "Max speed", value: "2 m/s (≈4 knots)" },
      { label: "Payload capacity", value: "Up to 450 Kg" },
    ],
    applications: ["Maritime surveillance", "Rescue operations", "Sea floor / river bed mapping", "Aqua-culture feeding"],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "abhyasa-mini",
    name: "ABHYASA Mini",
    category: "systems",
    type: "Training Drone",
    summary: "A 2 kg training drone from the THANOS Training Drones range.",
    image: img("abhyasa-mini", "THANOS ABHYASA Mini 2 kg training drone"),
    cataloguePage: 12,
    highlights: [
      { label: "All-up weight", value: "2 kg" },
      { label: "Flight time", value: "Up to 30 min" },
      { label: "Max speed", value: "Up to 10 m/s" },
    ],
    specs: [
      { label: "All-up weight", value: "2 Kg" },
      { label: "Dimensions", value: "350 x 350 x 240 mm" },
      { label: "Flight time", value: "Up to 30 Minutes" },
      { label: "Max speed", value: "Up to 10 m/s" },
    ],
    badges: ["Designed & Built in India"],
  },
  {
    slug: "abhyasa",
    name: "ABHYASA",
    category: "systems",
    type: "Training Drone",
    summary: "A 3.5 kg training drone with 60+ minutes of flight time, from the THANOS Training Drones range.",
    image: img("abhyasa", "THANOS ABHYASA 3.5 kg training drone"),
    cataloguePage: 12,
    highlights: [
      { label: "All-up weight", value: "3.5 kg" },
      { label: "Flight time", value: "60+ min" },
      { label: "Max speed", value: "Up to 10 m/s" },
    ],
    specs: [
      { label: "All-up weight", value: "3.5 Kg" },
      { label: "Dimensions", value: "890 x 890 x 230 mm" },
      { label: "Flight time", value: "60+ Minutes" },
      { label: "Max speed", value: "Up to 10 m/s" },
    ],
    badges: ["Designed & Built in India"],
  },
];

/** Custom platforms shown on /custom-platforms (catalogue pages 14-15). */
export interface CustomPlatform {
  slug: string;
  image: { src: string; alt: string; width: number; height: number };
  payload: string;
  flightTime: string;
  cataloguePage: number;
}

const cp = (slug: string, alt: string, payload: string, flightTime: string, cataloguePage: number): CustomPlatform => ({
  slug,
  image: img(slug, alt),
  payload,
  flightTime,
  cataloguePage,
});

export const CUSTOM_PLATFORMS: readonly CustomPlatform[] = [
  cp("custom-platform-1kg", "THANOS custom quadcopter platform, up to 1 kg payload", "Up to 1 Kg", "Up to 30+ Minutes", 14),
  cp("custom-platform-2kg", "THANOS custom quadcopter platform, up to 2 kg payload", "Up to 2 Kg", "Up to 30+ Minutes", 15),
  cp("custom-platform-3kg", "THANOS custom multirotor platform, up to 3 kg payload", "Up to 3 Kg", "Up to 30 Minutes", 14),
  cp("custom-platform-5kg", "THANOS custom quadcopter platform with tank, up to 5 kg payload", "Up to 5 Kg", "Up to 30 Minutes", 15),
  cp("custom-platform-10kg", "THANOS custom quadcopter platform, up to 10 kg payload", "Up to 10 Kg", "Up to 30 Minutes", 15),
];

/* ------------------------------------------------------------------ helpers */

export const getProduct = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);

export const getCategory = (id: CategoryId): Category => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const productsByCategory = (id: CategoryId): Product[] => PRODUCTS.filter((p) => p.category === id);

export const relatedProducts = (slug: string, count = 3): Product[] => {
  const current = getProduct(slug);
  if (!current) return [];
  const same = PRODUCTS.filter((p) => p.slug !== slug && p.category === current.category);
  const others = PRODUCTS.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...same, ...others].slice(0, count);
};
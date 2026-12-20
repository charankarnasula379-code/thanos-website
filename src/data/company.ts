/**
 * Single source of truth for company identity, contact details and navigation.
 * Every value here is taken from https://www.thanos.in/ or the 2026 product catalogue.
 */

export const SITE = {
  name: "THANOS Technologies",
  legalName: "THANOS Technologies Private Limited",
  shortName: "THANOS",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thanos.in",
  founded: 2016,
  motto: "Innovate · Integrate · Elevate",
  identity: "Designed & Built in India",
  description:
    "THANOS Technologies designs and builds unmanned aerial systems in India for agriculture, defence, surveillance, logistics and custom applications.",
} as const;

export const CONTACT = {
  website: "https://www.thanos.in/",
  email: "contact@thanos.in",
  salesEmail: "sales@thanos.in",
  phones: [
    { display: "+91 9154370050", tel: "+919154370050" },
    { display: "+91 9154370052", tel: "+919154370052" },
  ],
  address: {
    lines: ["IDA Jeedimetla, Phase-VI, Mettakanigudem,", "Hyderabad, Telangana - 500055."],
    street: "IDA Jeedimetla, Phase-VI, Mettakanigudem",
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500055",
    country: "IN",
  },
  /** wa.me click-to-chat. Uses the first official phone number - confirm it is registered on WhatsApp. */
  whatsapp: { number: "919154370050", message: "Hello THANOS, I would like to discuss a requirement." },
} as const;

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/thanostechnologies/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCD-fUcv3tMoiZTvqjX5cJWQ" },
  { label: "Instagram", href: "https://www.instagram.com/thanosdrones/" },
  { label: "Facebook", href: "https://www.facebook.com/thanostechnologies/" },
  { label: "X", href: "https://x.com/thanosindia" },
] as const;

/** Homepage anchors in their agreed order. `id` doubles as the scroll-spy key. */
export const NAV_LINKS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Products", href: "/#products", id: "products" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Why THANOS", href: "/#why-thanos", id: "why-thanos" },
  { label: "About Us", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;

export const SERVICE_LINKS = [
  { label: "Drones", href: "/products" },
  { label: "Drone Parts", href: "/parts" },
  { label: "Custom Drone Solutions", href: "/custom-platforms" },
] as const;

export const ENQUIRY_TYPES = [
  "Product Enquiry",
  "Agriculture Drones",
  "Drone Parts",
  "Custom Drone Solutions",
  "Contract Manufacturing",
  "Other",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export function whatsappLink(message: string = CONTACT.whatsapp.message): string {
  return `https://wa.me/${CONTACT.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
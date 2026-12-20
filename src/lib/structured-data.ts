import { CONTACT, SITE, SOCIAL_LINKS } from "@/data/company";
import type { Product } from "@/data/products";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/brand/thanos-logo-white.png`,
    foundingDate: String(SITE.founded),
    slogan: SITE.motto,
    description: SITE.description,
    email: CONTACT.email,
    telephone: CONTACT.phones[0].tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.locality,
      addressRegion: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.country,
    },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: CONTACT.salesEmail, telephone: CONTACT.phones[0].tel, areaServed: "IN" },
      { "@type": "ContactPoint", contactType: "customer support", email: CONTACT.email, telephone: CONTACT.phones[1].tel, areaServed: "IN" },
    ],
    sameAs: SOCIAL_LINKS.map((s) => s.href),
  };
}

export function productJsonLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    category: p.type,
    description: p.summary,
    image: `${SITE.url}${p.image.src}`,
    brand: { "@type": "Brand", name: "THANOS" },
    manufacturer: { "@type": "Organization", name: SITE.legalName },
    url: `${SITE.url}/products/${p.slug}`,
    additionalProperty: p.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
  };
}
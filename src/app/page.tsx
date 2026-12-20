import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Hero } from "@/components/sections/Hero";
import { ProductLineup } from "@/components/sections/ProductLineup";
import { Services } from "@/components/sections/Services";
import { WhyThanos } from "@/components/sections/WhyThanos";

/**
 * Homepage following the agreed 8-section architecture:
 * 01 Navigation (Header in RootLayout)
 * 02 Hero / Brand Introduction
 * 03 Product Lineup
 * 04 Services
 * 05 Why THANOS
 * 06 About THANOS
 * 07 Contact / Enquiry
 * 08 Footer (Footer in RootLayout)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductLineup />
      <Services />
      <WhyThanos />
      <AboutSection />
      <ContactSection />
    </>
  );
}
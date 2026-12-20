import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SITE } from "@/data/company";
import { organizationJsonLd } from "@/lib/structured-data";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "THANOS Technologies | Unmanned Aerial Systems - Designed & Built in India",
    template: "%s | THANOS Technologies",
  },
  description:
    "Purpose-driven unmanned aerial platforms and intelligent engineering solutions for agriculture, defence, surveillance and custom applications. Designed & built in India since 2016.",
  applicationName: SITE.name,
  keywords: [
    "THANOS Technologies",
    "drone manufacturer India",
    "agriculture drone",
    "SYENA-H10i",
    "Uluka",
    "Gaja heavy lift drone",
    "hybrid VTOL",
    "custom drone design",
    "ground control station",
    "Hyderabad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "THANOS Technologies | Engineering the next era of unmanned systems",
    description: "Designed & built in India since 2016. Agriculture, defence, surveillance and custom unmanned platforms.",
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />
      </body>
    </html>
  );
}
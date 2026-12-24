import type { Metadata } from "next";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Accessibility } from "@/components/landing/Accessibility";
import { CTA } from "@/components/landing/CTA";
import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Inside } from "@/components/landing/Inside";
import { About } from "@/components/landing/About";
import { DEVELOPER, SITE_DESCRIPTION, SITE_URL, SOURCE_URL, TEAM } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Describes the app to search engines. Only list what the app really offers.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hamro Saathi",
  alternateName: "हाम्रो साथी",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/opengraph-image.png`,
  screenshot: ["matching", "sequencing", "parent"].map(
    (name) => `${SITE_URL}/screenshots/${name}-en.webp`,
  ),
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  author: { "@type": "Person", ...DEVELOPER },
  creator: TEAM.map((name) =>
    name === DEVELOPER.name
      ? { "@type": "Person", ...DEVELOPER }
      : { "@type": "Person", name },
  ),
  award: "1st place, GMC Internal Hackathon 2026",
  sameAs: SOURCE_URL,
  inLanguage: ["ne", "en"],
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "NPR" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <main>
        <LandingHeader />
        <Hero />
        <Inside />
        <Features />
        <HowItWorks />
        <Accessibility />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

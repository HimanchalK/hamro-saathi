import type { Metadata } from "next";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { Accessibility } from "@/components/landing/Accessibility";
import { CTA } from "@/components/landing/CTA";
import { Features } from "@/components/landing/Features";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { DEVELOPER, SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Describes the app to search engines. Only list what the app really offers.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hamro Saathi",
  alternateName: "हाम्रो साथी",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/icons/icon-512.png`,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  author: { "@type": "Person", ...DEVELOPER },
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
        <Features />
        <HowItWorks />
        <Accessibility />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

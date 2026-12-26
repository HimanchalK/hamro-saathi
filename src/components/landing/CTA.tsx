// components/landing/CTA.tsx
// Responsibility: bottom-of-landing call-to-action. See StartLink for
// where the main button leads.

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { StartLink } from "@/components/landing/StartLink";
import { DemoButton } from "@/components/landing/DemoButton";

export function CTA() {
  const { t } = useLanguage();
  return (
    <section
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="cta-heading"
          className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground"
        >
          {t.landing.ctaTitle}
        </h2>
        <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-md mx-auto text-muted-foreground">
          {t.landing.ctaBody}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3">
          <StartLink />
          <DemoButton />
        </div>
        <p className="mt-4 text-base text-muted-foreground">
          {t.landing.note}
        </p>
      </div>
    </section>
  );
}

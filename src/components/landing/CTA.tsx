// components/landing/CTA.tsx
// Responsibility: bottom-of-landing call-to-action. "Start Learning" routes
// to /onboarding. If a child session already exists, the dashboard itself
// handles continuing (see dashboard redirect).

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { DemoButton } from "@/components/landing/DemoButton";
import { Sparkles } from "lucide-react";

export function CTA() {
  const { t } = useLanguage();
  return (
    <section
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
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
          <Link
            href="/onboarding"
            prefetch
            className={buttonVariants({ size: "lg", className: "gap-2" })}
          >
            <Sparkles className="h-5 w-5" />
            {t.landing.startLearning}
          </Link>
          <DemoButton />
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {t.landing.note}
        </p>
      </div>
    </section>
  );
}

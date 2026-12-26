// components/landing/HowItWorks.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { formatNumber } from "@/i18n/format";
import { ArrowRight } from "lucide-react";

export function HowItWorks() {
  const { language, t } = useLanguage();
  return (
    <section
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
          >
            {t.landing.stepsTitle}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-base sm:text-lg">
            {t.landing.stepsIntro}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-4">
          {t.landing.steps.map((item, index) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center flex-1 relative"
            >
              {/* Step circle */}
              <div
                className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold flex-shrink-0 shadow-sm"
                aria-hidden="true"
              >
                {formatNumber(index + 1, language)}
              </div>

              {/* Content */}
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-base text-muted-foreground leading-relaxed max-w-xs">
                {item.body}
              </p>

              {/* Connector arrow (hidden on mobile, shown on md+) */}
              {index < t.landing.steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)]"
                  aria-hidden="true"
                >
                  <div className="flex items-center justify-center w-full">
                    <div className="h-[2px] bg-border flex-1" />
                    <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0 -ml-1" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

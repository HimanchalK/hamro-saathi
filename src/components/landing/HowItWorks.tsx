// components/landing/HowItWorks.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { formatNumber } from "@/i18n/format";

export function HowItWorks() {
  const { language, t } = useLanguage();
  return (
    <section
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
          >
            {t.landing.stepsTitle}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            {t.landing.stepsIntro}
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {t.landing.steps.map((item, index) => (
            <li key={item.title} className="flex gap-4 rounded-2xl bg-learn-soft p-5 ring-1 ring-border md:flex-col">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
              >
                {formatNumber(index + 1, language)}
              </span>
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

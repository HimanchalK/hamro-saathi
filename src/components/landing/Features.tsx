// components/landing/Features.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

const FEATURES = [
  { id: "activities", image: "dinosaur/dinosaur1", tone: "bg-learn-soft" },
  { id: "talk", image: "cards/talk", tone: "bg-talk-soft" },
  { id: "day", image: "cards/day", tone: "bg-day-soft" },
  { id: "calm", image: "cards/breathe", tone: "bg-calm-soft" },
  { id: "feedback", image: "cards/happy", tone: "bg-card" },
  { id: "parents", image: "cards/grandparents", tone: "bg-card" },
] as const;

export function Features() {
  const { t } = useLanguage();
  return (
    <section
      className="bg-muted/60 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <h2 id="features-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.landing.featuresTitle}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{t.landing.featuresIntro}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {FEATURES.map(({ id, image, tone }) => (
            <li key={id} className={cn("flex gap-4 rounded-2xl p-5 ring-1 ring-border", tone)}>
              {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
              <img
                src={`/images/${image}.png`}
                alt=""
                loading="lazy" // guidelines-allow: browser setting, not wording
                className="picture-surface size-18 shrink-0 self-start rounded-xl object-contain p-1.5"
              />
              <div className="space-y-1">
                <h3 className="text-xl font-semibold">{t.landing.features[id].title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {t.landing.features[id].body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

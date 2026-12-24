// components/landing/Inside.tsx
// Responsibility: real screenshots of the app, in the language being read.
// Retake them when these screens change: public/screenshots/<id>-<language>.webp

"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";

const SCREENS = ["matching", "sequencing", "parent"] as const;

export function Inside() {
  const { language, t } = useLanguage();
  return (
    <section
      className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8"
      aria-labelledby="inside-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2
            id="inside-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t.landing.insideTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
            {t.landing.insideIntro}
          </p>
        </div>

        <ul className="grid gap-10 lg:grid-cols-3 lg:gap-6">
          {SCREENS.map((id) => (
            <li key={id} className="flex flex-col gap-4">
              <Image
                src={`/screenshots/${id}-${language}.webp`}
                alt={t.landing.inside[id].alt}
                width={1200}
                height={900}
                sizes="(min-width: 1024px) 370px, 100vw"
                className="h-auto w-full rounded-2xl border border-border"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-foreground">
                  {t.landing.inside[id].title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.landing.inside[id].body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

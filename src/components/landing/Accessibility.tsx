// components/landing/Accessibility.tsx
"use client";

import { Keyboard, Moon, Type, WifiOff } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";

const FEATURES = [
  { id: "calm", icon: Moon },
  { id: "font", icon: Type },
  { id: "input", icon: Keyboard },
  { id: "offline", icon: WifiOff },
] as const;

export function Accessibility() {
  const { t } = useLanguage();
  return (
    <section
      className="bg-muted/60 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      aria-labelledby="accessibility-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 id="accessibility-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.landing.accessTitle}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{t.landing.accessIntro}</p>
        </div>

        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {FEATURES.map(({ id, icon: Icon }) => (
            <li key={id} className="space-y-1">
              <Icon className="size-7 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-xl font-semibold">{t.landing.access[id].title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.landing.access[id].body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

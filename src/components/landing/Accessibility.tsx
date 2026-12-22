// components/landing/Accessibility.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { Keyboard, Moon, Type } from "lucide-react";

const FEATURES = [
  { id: "calm", icon: Moon },
  { id: "font", icon: Type },
  { id: "input", icon: Keyboard },
] as const;

export function Accessibility() {
  const { t } = useLanguage();
  return (
    <section
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-muted/40"
      aria-labelledby="accessibility-heading"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2
            id="accessibility-heading"
            className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
          >
            {t.landing.accessTitle}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-base sm:text-lg">
            {t.landing.accessIntro}
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card key={feature.id}>
              <CardContent className="flex flex-col items-center text-center gap-4 p-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center">
                  <feature.icon className="h-7 w-7 text-amber-600" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {t.landing.access[feature.id].title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.landing.access[feature.id].body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

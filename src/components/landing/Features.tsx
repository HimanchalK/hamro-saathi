// components/landing/Features.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  Eye,
  Calculator,
  ListOrdered,
  LayoutDashboard,
  Smile,
} from "lucide-react";

const FEATURES = [
  { id: "interests", icon: Heart },
  { id: "matching", icon: Eye },
  { id: "counting", icon: Calculator },
  { id: "sequencing", icon: ListOrdered },
  { id: "parents", icon: LayoutDashboard },
  { id: "feedback", icon: Smile },
] as const;

export function Features() {
  const { t } = useLanguage();
  return (
    <section
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-muted/40"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight"
          >
            {t.landing.featuresTitle}
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto text-base sm:text-lg">
            {t.landing.featuresIntro}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card key={feature.id} className="group">
              <CardContent className="flex flex-col gap-4 p-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {t.landing.features[feature.id].title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t.landing.features[feature.id].body}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

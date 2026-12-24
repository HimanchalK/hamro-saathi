// components/onboarding/InterestSelector.tsx
import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { INTERESTS } from "@/data/interests";
import { ArrowRight } from "lucide-react";

import type { Interest } from "@/types";

interface InterestSelectorProps {
  selected: Interest | null;
  onSelect: (interest: Interest) => void;
  onContinue: () => void;
}

export function InterestSelector({
  selected,
  onSelect,
  onContinue,
}: InterestSelectorProps) {
  const { t } = useLanguage();
  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-medium text-foreground">
          {t.onboarding.interestTitle}
        </h2>
        <p className="text-sm text-muted-foreground">
          {t.onboarding.interestHint}
        </p>
      </div>

      {/* Interest cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {INTERESTS.map(({ id, picture }) => (
          <Card
            key={id}
            role="button"
            tabIndex={0}
            aria-pressed={selected === id}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(id);
              }
            }}
            className={cn(
              "cursor-pointer transition-all duration-200 hover:shadow-md focus-visible:ring-2 focus-visible:ring-primary",
              selected === id
                ? "border-primary bg-primary/5 shadow-card ring-1 ring-primary/30"
                : "border-border bg-card hover:bg-accent/30",
            )}
          >
            <CardContent className="flex flex-col items-center text-center p-6 space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
              <img
                src={`/images/${picture}`}
                alt=""
                className="size-20 object-contain"
              />
              <div>
                <h3 className="font-medium text-foreground">{t.interests[id]}</h3>
                <p className="text-sm text-muted-foreground">{t.onboarding.interestBody[id]}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Continue button */}
      <Button
        onClick={onContinue}
        disabled={!selected}
        size="lg"
        className="w-full sm:w-auto text-base"
      >
        {t.common.continue}
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );
}

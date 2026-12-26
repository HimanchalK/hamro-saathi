// components/onboarding/InterestSelector.tsx
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INTERESTS } from "@/data/interests";
import { useLanguage } from "@/i18n/useLanguage";
import type { Interest } from "@/types";

interface InterestSelectorProps {
  selected: Interest | null;
  onSelect: (interest: Interest) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function InterestSelector({
  selected,
  onSelect,
  onContinue,
  onBack,
}: InterestSelectorProps) {
  const { t } = useLanguage();

  // The name form is gone, so tell keyboard and screen reader users where they are.
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus(), []);

  return (
    <div className="w-full space-y-6">
      <div className="space-y-1">
        <h2
          ref={titleRef}
          id="interest-title"
          tabIndex={-1}
          className="text-2xl font-medium text-foreground outline-none"
        >
          {t.onboarding.interestTitle}
        </h2>
        <p className="text-base text-muted-foreground">{t.onboarding.interestHint}</p>
      </div>

      <div role="radiogroup" aria-labelledby="interest-title" className="grid gap-3 sm:grid-cols-3">
        {INTERESTS.map(({ id, picture }) => (
          <label
            key={id}
            className="relative flex cursor-pointer items-center gap-4 rounded-2xl bg-card p-4 text-left ring-1 ring-border hover:bg-muted has-checked:bg-primary/5 has-checked:ring-3 has-checked:ring-primary has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring sm:flex-col sm:text-center"
          >
            <input
              type="radio"
              name="interest"
              checked={selected === id}
              onChange={() => onSelect(id)}
              className="peer sr-only"
            />
            <Check
              aria-hidden="true"
              className="absolute top-3 right-3 hidden size-7 rounded-full bg-primary p-1 text-primary-foreground peer-checked:block"
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
            <img src={`/images/${picture}`} alt="" className="size-20 shrink-0 object-contain sm:size-28" />
            <span>
              <span className="block font-heading text-xl font-semibold">{t.interests[id]}</span>
              <span className="block text-base text-muted-foreground">
                {t.onboarding.interestBody[id]}
              </span>
            </span>
          </label>
        ))}
      </div>

      <div className="flex flex-col-reverse justify-center gap-3 sm:flex-row">
        <Button variant="outline" size="lg" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          {t.onboarding.changeName}
        </Button>
        <Button size="lg" onClick={onContinue} disabled={!selected}>
          {t.common.continue}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

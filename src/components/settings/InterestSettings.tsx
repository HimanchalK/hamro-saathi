// components/settings/InterestSettings.tsx
// Responsibility: let a child or parent choose another interest at any time.
// Only the pictures change: progress is saved per lesson, not per interest.

import { useState } from "react";
import { INTERESTS } from "@/data/interests";
import { useLanguage } from "@/i18n/useLanguage";
import { getInterest, setInterest } from "@/services/children";
import type { InterestTag } from "@/types";

interface InterestSettingsProps {
  childId: string;
  onChange?: (interest: InterestTag) => void;
}

export function InterestSettings({ childId, onChange }: InterestSettingsProps) {
  const { t } = useLanguage();
  const [chosen, setChosen] = useState(() => getInterest(childId));

  if (!chosen) return null; // no profile on this device

  function choose(interest: InterestTag) {
    setInterest(childId, interest);
    setChosen(interest);
    onChange?.(interest);
  }

  return (
    <fieldset>
      <legend className="font-heading text-2xl font-semibold text-foreground">
        {t.interestSettings.title}
      </legend>
      <p className="text-base text-muted-foreground">{t.interestSettings.intro}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {INTERESTS.map(({ id, picture }) => (
          <label
            key={id}
            className="flex min-h-20 items-center gap-3 rounded-2xl bg-card px-4 py-3 ring-1 ring-border cursor-pointer has-checked:ring-2 has-checked:ring-primary"
          >
            <input
              type="radio"
              name="interest"
              checked={chosen === id}
              onChange={() => choose(id)}
              className="size-6 shrink-0 accent-primary"
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
            <img
              src={`/images/${picture}`}
              alt=""
              className="size-14 object-contain"
            />
            <span className="text-base font-medium text-foreground">
              {t.interests[id]}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

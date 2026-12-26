// components/activity/ProgressBar.tsx
// Responsibility: which question this is, in words and as one mark for each.

import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { t } = useLanguage();

  return (
    <div className="min-w-0 flex-1 space-y-1.5">
      <p className="text-base font-medium text-foreground">
        {t.activity.questionProgress(current + 1, total)}
      </p>
      <div aria-hidden="true" className="flex max-w-md gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-3 flex-1 rounded-full border-2",
              i <= current ? "border-primary bg-primary" : "border-input bg-card",
            )}
          />
        ))}
      </div>
    </div>
  );
}

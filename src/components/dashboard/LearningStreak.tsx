// components/dashboard/LearningStreak.tsx
// Responsibility: subtle streak indicator (only shows when > 0).

import { useLanguage } from "@/i18n/useLanguage";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface LearningStreakProps {
  days: number;
  className?: string;
}

export function LearningStreak({ days, className }: LearningStreakProps) {
  const { t } = useLanguage();
  if (days <= 0) return null;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-2xl bg-card px-4 py-3 ring-1 ring-border",
        className,
      )}
    >
      <Flame className="size-5 text-primary" strokeWidth={1.5} />
      <p className="text-sm font-medium text-foreground">
        {t.dashboard.streak(days)}
      </p>
    </div>
  );
}

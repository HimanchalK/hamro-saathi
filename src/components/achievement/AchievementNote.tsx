// components/achievement/AchievementNote.tsx
// Responsibility: tell the child which achievement a lesson just unlocked. It
// is part of the completion screen, so it never covers anything.

import { useLanguage } from "@/i18n/useLanguage";
import { Star } from "lucide-react";
import type { Achievement } from "@/types/achievement";

export function AchievementNote({ achievement }: { achievement: Achievement }) {
  const { language, t } = useLanguage();

  return (
    <div className="flex w-full max-w-sm items-start gap-3 rounded-2xl bg-card px-5 py-4 text-left text-foreground ring-1 ring-primary/20">
      <div
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"
      >
        <Star className="size-5" fill="currentColor" strokeWidth={1.5} />
      </div>
      <div className="space-y-0.5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {t.dashboard.newAchievement}
        </p>
        <p className="font-heading text-base font-medium">
          {achievement.title[language]}
        </p>
        <p className="text-sm text-muted-foreground">
          {achievement.description[language]}
        </p>
      </div>
    </div>
  );
}

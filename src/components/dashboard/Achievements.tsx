// components/dashboard/Achievements.tsx
// Responsibility: what the child has earned so far. The ones still to come are
// tucked away, so the screen shows what was done rather than what is missing.

import { Star } from "lucide-react";
import { AchievementCard } from "@/components/achievement/AchievementCard";
import { useLanguage } from "@/i18n/useLanguage";
import { ACHIEVEMENTS, getAchievementProgress } from "@/services/achievement";

export function Achievements({ childId, streak }: { childId: string; streak: number }) {
  const { language, t } = useLanguage();
  const progress = getAchievementProgress(childId);
  const earned = ACHIEVEMENTS.filter((a) => progress[a.id].status === "unlocked");

  return (
    <section aria-labelledby="achievements" className="space-y-4">
      <h2 id="achievements" className="text-2xl font-semibold">
        {t.dashboard.achievements}
      </h2>
      {earned.length > 0 || streak > 0 ? (
        <ul className="flex flex-wrap gap-3">
          {earned.map((a) => (
            <li
              key={a.id}
              className="flex items-center gap-2 rounded-2xl bg-card px-4 py-3 text-base font-medium ring-1 ring-border"
            >
              <Star className="size-5 text-primary" fill="currentColor" aria-hidden="true" />
              {a.title[language]}
            </li>
          ))}
          {streak > 0 ? (
            <li className="flex items-center rounded-2xl bg-card px-4 py-3 text-base font-medium ring-1 ring-border">
              {t.dashboard.streak(streak)}
            </li>
          ) : null}
        </ul>
      ) : null}
      <details className="group">
        <summary className="inline-flex min-h-11 cursor-pointer items-center rounded-2xl px-1 text-base text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring">
          {t.dashboard.allAchievements}
        </summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => (
            <AchievementCard key={a.id} achievement={a} {...progress[a.id]} />
          ))}
        </div>
      </details>
    </section>
  );
}

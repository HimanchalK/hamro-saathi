// services/achievement.ts
// Responsibility: achievement definitions, and each child's progress towards
// them. Progress is calculated from saved lessons, sessions and streaks, so it
// always matches what the child has actually done.

import { LESSONS } from "@/data/lessons";
import { getSessions } from "@/services/analytics";
import { getCompletions } from "@/services/progress";
import { getBestStreak } from "@/services/streak";
import type {
  Achievement,
  AchievementId,
  AchievementProgressRow,
  AchievementStatus,
} from "@/types/achievement";

export const ACHIEVEMENTS: readonly Achievement[] = [
  {
    id: "first_lesson",
    title_np: "पहिलो पाठ",
    description_np: "आफ्नो पहिलो पाठ सकाउनुहोस्",
    icon: "star",
    goal: 1,
    kind: "lesson_count",
  },
  {
    id: "completed_theme",
    title_np: "थीम समाप्त",
    description_np: "एउटा पूरै थीम पूरा गर्नुहोस्",
    icon: "trophy",
    goal: 3,
    kind: "themes",
  },
  {
    id: "streak_3",
    title_np: "३ दिन निरन्तर",
    description_np: "लगातार तीन दिन सिक्नुहोस्",
    icon: "flame",
    goal: 3,
    kind: "streak_days",
  },
  {
    id: "perfect_score",
    title_np: "उत्कृष्ट अंक",
    description_np: "कुनै गल्ती बिना पाठ सकाउनुहोस्",
    icon: "sparkles",
    goal: 1,
    kind: "perfect_score",
  },
  {
    id: "explorer",
    title_np: "अन्वेषक",
    description_np: "हरेक प्रकारको गतिविधि अनुभव गर्नुहोस्",
    icon: "compass",
    goal: 3,
    kind: "activity_types",
  },
] as const;

function statusFromProgress(value: number, goal: number): AchievementStatus {
  if (value >= goal) return "unlocked";
  if (value > 0) return "in_progress";
  return "locked";
}

export function getAchievementProgress(
  childId: string,
): Record<AchievementId, AchievementProgressRow> {
  const completions = getCompletions(childId);
  const completed = LESSONS.filter((l) => completions[l.id]);

  const values: Record<AchievementId, number> = {
    first_lesson: completed.length,
    completed_theme: completed.length,
    streak_3: getBestStreak(childId),
    perfect_score: getSessions(childId).filter((s) => s.firstTry === s.total)
      .length,
    explorer: new Set(completed.map((l) => l.activity_type)).size,
  };

  const rows = {} as Record<AchievementId, AchievementProgressRow>;
  for (const { id, goal } of ACHIEVEMENTS) {
    const progress = Math.min(values[id], goal);
    rows[id] = {
      achievement_id: id,
      progress,
      status: statusFromProgress(progress, goal),
    };
  }
  return rows;
}

export function getUnlockedAchievements(childId: string): Achievement[] {
  const progress = getAchievementProgress(childId);
  return ACHIEVEMENTS.filter((a) => progress[a.id].status === "unlocked");
}

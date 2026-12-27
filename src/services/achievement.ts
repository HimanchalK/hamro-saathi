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
    title: { ne: "पहिलो पाठ", en: "First Lesson" },
    description: { ne: "आफ्नो पहिलो पाठ सकाउनुहोस्", en: "Finish your first lesson" },
    icon: "star",
    goal: 1,
    kind: "lesson_count",
  },
  {
    id: "completed_theme",
    title: { ne: "तीन पाठ", en: "Three Lessons" },
    description: { ne: "तीन फरक पाठ सकाउनुहोस्", en: "Finish three different lessons" },
    icon: "trophy",
    goal: 3,
    kind: "themes",
  },
  {
    id: "streak_3",
    title: { ne: "३ दिन लगातार", en: "3-Day Streak" },
    description: { ne: "लगातार तीन दिन सिक्नुहोस्", en: "Learn three days in a row" },
    icon: "flame",
    goal: 3,
    kind: "streak_days",
  },
  {
    id: "perfect_score",
    title: { ne: "सबै मिल्यो", en: "Perfect Score" },
    description: { ne: "सबै उत्तर पहिलो पटकमै मिलाउनुहोस्", en: "Find every answer on the first try" },
    icon: "sparkles",
    goal: 1,
    kind: "perfect_score",
  },
  {
    id: "explorer",
    title: { ne: "नयाँ कुरा खोज्ने", en: "Explorer" },
    description: { ne: "तीन किसिमका गतिविधि गरेर हेर्नुहोस्", en: "Try three kinds of activity" },
    icon: "compass",
    goal: 3,
    kind: "activity_types",
  },
  {
    id: "all_lessons",
    title: { ne: "सबै पाठ", en: "Every Lesson" },
    description: { ne: "हरेक पाठ सकाउनुहोस्", en: "Finish every lesson" },
    icon: "trophy",
    goal: LESSONS.length,
    kind: "lesson_count",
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
    all_lessons: completed.length,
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

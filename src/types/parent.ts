// types/parent.ts
// Responsibility: shared prop shapes used by the parent-facing UI surfaces
// so components stay self-documenting.

import type { Localized } from "@/i18n/language";
import type { ActivityType } from "@/types/activity";

export interface RecentLesson {
  readonly lessonId: string;
  readonly title: Localized;
  readonly activity_type: ActivityType;
  readonly status: "completed" | "current" | "locked";
  readonly score?: number;
  readonly total?: number;
  readonly completedAt?: string | null;
}

export interface WeeklyActivityPoint {
  readonly date: string;
  readonly correct: number;
  readonly total: number;
}

export interface StrengthRow {
  readonly activity: ActivityType;
  readonly count: number;
}

export interface InsightSummary {
  // days with a finished lesson, out of the last 7
  readonly activeDays: number;
  readonly averageAccuracy: number | null;
  readonly timeLearningMinutes: number;
  readonly favouriteActivity: ActivityType | null;
  readonly recentSessions: readonly RecentLesson[];
}

export interface ParentInsights {
  readonly summary: InsightSummary;
  readonly weekly: readonly WeeklyActivityPoint[];
  readonly strengths: readonly StrengthRow[];
  readonly needsPractice: readonly StrengthRow[];
}

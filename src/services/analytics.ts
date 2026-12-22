// services/analytics.ts
// Responsibility: finished lesson sessions, and the parent dashboard figures
// calculated from them.

import { LESSONS } from "@/data/lessons";
import { daysAgo, localDay } from "@/lib/date";
import { readJSON, writeJSON } from "@/lib/storage";
import type { ActivityType } from "@/types/activity";
import type { ParentInsights, StrengthRow } from "@/types/parent";

export interface LearningSession {
  readonly lessonId: string;
  readonly startedAt: string;
  readonly endedAt: string;
  // questions answered correctly on the first try
  readonly firstTry: number;
  readonly total: number;
}

const MAX_SESSIONS = 200;
const STRONG_ACCURACY = 0.8;

const ACTIVITY_LABEL: Record<ActivityType, string> = {
  matching: "Matching · म्याचिङ",
  counting: "Counting · गणना",
  sequencing: "Sequencing · अनुक्रम",
};

const key = (childId: string) => `hamro:sessions:${childId}`;

// oldest first
export function getSessions(childId: string): LearningSession[] {
  return readJSON<LearningSession[]>(key(childId), []);
}

export function saveSessions(
  childId: string,
  sessions: readonly LearningSession[],
): void {
  writeJSON(key(childId), sessions.slice(-MAX_SESSIONS));
}

export function recordSession(childId: string, session: LearningSession): void {
  saveSessions(childId, [...getSessions(childId), session]);
}

export function getParentInsights(childId: string): ParentInsights {
  const sessions = getSessions(childId);

  const weekly = [6, 5, 4, 3, 2, 1, 0].map((n) => {
    const date = localDay(daysAgo(n));
    const onDay = sessions.filter((s) => localDay(s.endedAt) === date);
    return {
      date,
      correct: onDay.reduce((sum, s) => sum + s.firstTry, 0),
      total: onDay.reduce((sum, s) => sum + s.total, 0),
    };
  });

  const strengths: StrengthRow[] = [];
  const needsPractice: StrengthRow[] = [];
  let favourite: { type: ActivityType; plays: number } | null = null;

  for (const lesson of LESSONS) {
    const played = sessions.filter((s) => s.lessonId === lesson.id);
    if (played.length === 0) continue;

    if (!favourite || played.length > favourite.plays) {
      favourite = { type: lesson.activity_type, plays: played.length };
    }

    const correct = played.reduce((sum, s) => sum + s.firstTry, 0);
    const total = played.reduce((sum, s) => sum + s.total, 0);
    const label = ACTIVITY_LABEL[lesson.activity_type];
    if (correct / total >= STRONG_ACCURACY) {
      strengths.push({ label, count: correct });
    } else {
      needsPractice.push({ label, count: total - correct });
    }
  }

  const correct = sessions.reduce((sum, s) => sum + s.firstTry, 0);
  const total = sessions.reduce((sum, s) => sum + s.total, 0);
  const learningMs = sessions.reduce(
    (sum, s) => sum + (Date.parse(s.endedAt) - Date.parse(s.startedAt)),
    0,
  );

  return {
    weekly,
    strengths,
    needsPractice,
    summary: {
      activeDays: weekly.filter((d) => d.total > 0).length,
      averageAccuracy: total > 0 ? correct / total : null,
      timeLearningMinutes: Math.round(learningMs / 60_000),
      favouriteActivity: favourite?.type ?? null,
      recentSessions: sessions
        .slice(-5)
        .reverse()
        .flatMap((s) => {
          const lesson = LESSONS.find((l) => l.id === s.lessonId);
          if (!lesson) return [];
          return {
            lessonId: s.lessonId,
            title_np: lesson.title_np,
            activity_type: lesson.activity_type,
            status: "completed" as const,
            score: s.firstTry,
            total: s.total,
            completedAt: s.endedAt,
          };
        }),
    },
  };
}

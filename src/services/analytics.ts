// services/analytics.ts
// Responsibility: finished lesson sessions, and the parent dashboard figures
// calculated from them.

import { LESSONS } from "@/data/lessons";
import { daysAgo, localDay } from "@/lib/date";
import { readJSON, writeJSON } from "@/lib/storage";
import type { ActivityRow, ParentInsights } from "@/types/parent";

export interface LearningSession {
  readonly lessonId: string;
  readonly startedAt: string;
  readonly endedAt: string;
  // questions answered correctly on the first try
  readonly firstTry: number;
  readonly total: number;
}

const MAX_SESSIONS = 200;
// below this share of first-try answers, playing together again is suggested
const SUGGEST_BELOW = 0.8;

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

  const activities: ActivityRow[] = LESSONS.map((lesson) => {
    const played = sessions.filter((s) => s.lessonId === lesson.id);
    return {
      activity: lesson.activity_type,
      lessons: played.length,
      firstTry: played.reduce((sum, s) => sum + s.firstTry, 0),
      total: played.reduce((sum, s) => sum + s.total, 0),
    };
  });
  const mostPlayed = activities.reduce<ActivityRow | null>(
    (most, row) => (row.lessons > (most?.lessons ?? 0) ? row : most),
    null,
  );

  const learningMs = sessions.reduce(
    (sum, s) => sum + (Date.parse(s.endedAt) - Date.parse(s.startedAt)),
    0,
  );

  return {
    weekly,
    activities,
    suggestions: activities
      .filter((r) => r.total > 0 && r.firstTry / r.total < SUGGEST_BELOW)
      .map((r) => r.activity),
    summary: {
      activeDays: weekly.filter((d) => d.total > 0).length,
      firstTry: sessions.reduce((sum, s) => sum + s.firstTry, 0),
      total: sessions.reduce((sum, s) => sum + s.total, 0),
      timeLearningMinutes: Math.round(learningMs / 60_000),
      mostPlayed: mostPlayed?.activity ?? null,
      recentSessions: sessions
        .slice(-5)
        .reverse()
        .flatMap((s) => {
          const lesson = LESSONS.find((l) => l.id === s.lessonId);
          if (!lesson) return [];
          return {
            lessonId: s.lessonId,
            title: lesson.title,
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

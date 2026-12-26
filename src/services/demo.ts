// services/demo.ts
// Responsibility: a sample child so visitors can explore the app without
// onboarding. Every start creates a fresh copy in the visitor's own browser,
// and leaving returns to whichever profile was active before.

import { EXAMPLE_DAYS } from "@/data/cards";
import { LESSONS } from "@/data/lessons";
import { daysAgo, localDay } from "@/lib/date";
import { readJSON, removeKey, writeJSON } from "@/lib/storage";
import { saveSessions } from "@/services/analytics";
import { saveChild } from "@/services/children";
import { clearLevels, setLevel } from "@/services/level";
import { newItem, savePlan } from "@/services/plan";
import { saveCompletions } from "@/services/progress";
import { clearPosition } from "@/services/resume";
import { getActiveChildId, setActiveChildId } from "@/services/session";
import { saveStreak } from "@/services/streak";
import { LEVELS } from "@/types/activity";

export const DEMO_CHILD_ID = "demo";
const PREVIOUS_KEY = "hamro:before-demo";

function sampleSession(day: number, minutes: number, firstTry: number) {
  const start = daysAgo(day);
  start.setHours(16, 0, 0, 0);
  return {
    lessonId: "matching",
    startedAt: start.toISOString(),
    endedAt: new Date(start.getTime() + minutes * 60_000).toISOString(),
    firstTry,
    total: 4,
  };
}

export function startDemo(): void {
  const active = getActiveChildId();
  if (active !== DEMO_CHILD_ID) writeJSON(PREVIOUS_KEY, active);

  const sessions = [
    sampleSession(5, 6, 2),
    sampleSession(4, 5, 3),
    sampleSession(2, 5, 4),
    sampleSession(1, 4, 4),
  ];

  saveChild({
    id: DEMO_CHILD_ID,
    name: "Asha",
    interest_tag: "dinosaur",
    created_at: sessions[0].startedAt,
  });
  saveCompletions(DEMO_CHILD_ID, { matching: sessions[0].endedAt });
  saveSessions(DEMO_CHILD_ID, sessions);
  LESSONS.forEach((lesson) =>
    LEVELS.forEach((level) => clearPosition(DEMO_CHILD_ID, lesson.id, level)),
  );
  // Finishing Matching once more shows how the app offers another level.
  clearLevels(DEMO_CHILD_ID);
  setLevel(DEMO_CHILD_ID, "matching", 2, sessions[0].startedAt);
  // Two days so far: finishing one lesson today unlocks the 3-day streak.
  saveStreak(DEMO_CHILD_ID, {
    lastActiveDate: localDay(daysAgo(1)),
    days: 2,
    best: 2,
  });
  savePlan(
    DEMO_CHILD_ID,
    EXAMPLE_DAYS.morning.map((card, i) => ({ ...newItem({ card }), done: i < 2 })),
  );
  setActiveChildId(DEMO_CHILD_ID);
}

// The family's own profile, also while the demo is open.
export function getOwnChildId(): string | null {
  const active = getActiveChildId();
  return active === DEMO_CHILD_ID
    ? readJSON<string | null>(PREVIOUS_KEY, null)
    : active;
}

export function exitDemo(): void {
  setActiveChildId(readJSON<string | null>(PREVIOUS_KEY, null));
  removeKey(PREVIOUS_KEY);
}

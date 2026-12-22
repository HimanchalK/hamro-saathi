// services/streak.ts
// Responsibility: the daily learning streak. A day counts once the child
// finishes a lesson on it.

import { daysAgo, localDay } from "@/lib/date";
import { readJSON, writeJSON } from "@/lib/storage";

export interface StreakState {
  readonly lastActiveDate: string;
  readonly days: number;
  // longest streak so far, so an earned achievement is never taken away
  readonly best: number;
}

const key = (childId: string) => `hamro:streak:${childId}`;

function read(childId: string): StreakState | null {
  return readJSON<StreakState | null>(key(childId), null);
}

export function saveStreak(childId: string, state: StreakState): void {
  writeJSON(key(childId), state);
}

export function getStreak(childId: string): number {
  const state = read(childId);
  if (!state) return 0;
  // still alive if the child learned today or yesterday
  return state.lastActiveDate >= localDay(daysAgo(1)) ? state.days : 0;
}

export function getBestStreak(childId: string): number {
  return read(childId)?.best ?? 0;
}

export function recordStreakActivity(childId: string): void {
  const today = localDay();
  const state = read(childId);
  if (state?.lastActiveDate === today) return;

  const days = getStreak(childId) + 1;
  saveStreak(childId, {
    lastActiveDate: today,
    days,
    best: Math.max(days, state?.best ?? 0),
  });
}

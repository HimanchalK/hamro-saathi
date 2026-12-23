// services/level.ts
// Responsibility: which level of each activity a child has chosen, and when to
// offer another one. The app only ever asks: a level changes when the child or
// a parent says so, never by itself.

import { readJSON, writeJSON } from "@/lib/storage";
import { getSessions } from "@/services/analytics";
import type { Level } from "@/types/activity";

interface ChosenLevel {
  readonly level: Level;
  // Only lessons finished after this count towards the next offer.
  readonly since: string;
}

type ChosenLevels = Readonly<Record<string, ChosenLevel>>;

// One lesson says little (a tired day, a lucky guess), so look at the last two.
const LESSONS_BEFORE_OFFER = 2;
const OFFER_NEXT_FROM = 0.75;
const OFFER_PREVIOUS_BELOW = 0.5;

const key = (childId: string) => `hamro:levels:${childId}`;

const readLevels = (childId: string) =>
  readJSON<ChosenLevels>(key(childId), {});

export function getLevel(childId: string, lessonId: string): Level {
  return readLevels(childId)[lessonId]?.level ?? 1;
}

export function setLevel(
  childId: string,
  lessonId: string,
  level: Level,
  since: string = new Date().toISOString(),
): void {
  writeJSON(key(childId), {
    ...readLevels(childId),
    [lessonId]: { level, since },
  });
}

export function clearLevels(childId: string): void {
  writeJSON(key(childId), {});
}

// The neighbouring level to offer after a finished lesson, or null. Stopping
// part-way is not a finished lesson, so it never leads to an offer.
export function getLevelOffer(childId: string, lessonId: string): Level | null {
  const chosen = readLevels(childId)[lessonId];
  const level = chosen?.level ?? 1;
  const recent = getSessions(childId)
    .filter((s) => s.lessonId === lessonId)
    .filter((s) => !chosen || s.endedAt > chosen.since)
    .slice(-LESSONS_BEFORE_OFFER);
  if (recent.length < LESSONS_BEFORE_OFFER) return null;

  const shares = recent.map((s) => s.firstTry / s.total);
  if (level < 3 && shares.every((share) => share >= OFFER_NEXT_FROM)) {
    return (level + 1) as Level;
  }
  if (level > 1 && shares.every((share) => share < OFFER_PREVIOUS_BELOW)) {
    return (level - 1) as Level;
  }
  return null;
}

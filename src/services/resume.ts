// services/resume.ts
// Responsibility: where a child stopped inside an unfinished lesson, so taking
// a break never costs them the questions they already answered.

import { readJSON, removeKey, writeJSON } from "@/lib/storage";
import type { Level } from "@/types/activity";

export interface LessonPosition {
  readonly index: number;
  readonly score: number;
  readonly firstTry: number;
}

// Each level keeps its own place, so changing level never loses one.
const key = (childId: string, lessonId: string, level: Level) =>
  `hamro:resume:${childId}:${lessonId}:${level}`;

export function getPosition(
  childId: string,
  lessonId: string,
  level: Level,
  totalQuestions: number,
): LessonPosition {
  const saved = readJSON<LessonPosition | null>(
    key(childId, lessonId, level),
    null,
  );
  // ignore a position the lesson no longer has (its questions were changed)
  if (!saved || saved.index >= totalQuestions) {
    return { index: 0, score: 0, firstTry: 0 };
  }
  return saved;
}

export function savePosition(
  childId: string,
  lessonId: string,
  level: Level,
  position: LessonPosition,
): void {
  writeJSON(key(childId, lessonId, level), position);
}

export function clearPosition(
  childId: string,
  lessonId: string,
  level: Level,
): void {
  removeKey(key(childId, lessonId, level));
}

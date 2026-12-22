// services/resume.ts
// Responsibility: where a child stopped inside an unfinished lesson, so taking
// a break never costs them the questions they already answered.

import { readJSON, removeKey, writeJSON } from "@/lib/storage";

export interface LessonPosition {
  readonly index: number;
  readonly score: number;
  readonly firstTry: number;
}

const key = (childId: string, lessonId: string) =>
  `hamro:resume:${childId}:${lessonId}`;

export function getPosition(
  childId: string,
  lessonId: string,
  totalQuestions: number,
): LessonPosition {
  const saved = readJSON<LessonPosition | null>(key(childId, lessonId), null);
  // ignore a position the lesson no longer has (its questions were changed)
  if (!saved || saved.index >= totalQuestions) {
    return { index: 0, score: 0, firstTry: 0 };
  }
  return saved;
}

export function savePosition(
  childId: string,
  lessonId: string,
  position: LessonPosition,
): void {
  writeJSON(key(childId, lessonId), position);
}

export function clearPosition(childId: string, lessonId: string): void {
  removeKey(key(childId, lessonId));
}

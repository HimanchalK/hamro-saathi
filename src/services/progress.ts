// services/progress.ts
// Responsibility: which lessons a child has completed. Only completions are
// stored; locked/current is derived from lesson order, so the two can never
// disagree.

import { LESSONS } from "@/data/lessons";
import { readJSON, writeJSON } from "@/lib/storage";
import type { ProgressLesson } from "@/types";

// lesson id -> ISO time it was first completed
export type Completions = Record<string, string>;

const key = (childId: string) => `hamro:progress:${childId}`;

export function getCompletions(childId: string): Completions {
  return readJSON<Completions>(key(childId), {});
}

export function saveCompletions(childId: string, value: Completions): void {
  writeJSON(key(childId), value);
}

export async function getProgress(childId: string): Promise<ProgressLesson[]> {
  const completions = getCompletions(childId);
  const current = LESSONS.find((l) => !completions[l.id]);

  return LESSONS.map((lesson) => ({
    lesson_id: lesson.id,
    status: completions[lesson.id]
      ? "completed"
      : lesson === current
        ? "current"
        : "locked",
    completed_at: completions[lesson.id] ?? null,
    lessons: lesson,
  }));
}

export async function completeLesson(
  childId: string,
  lessonId: string,
): Promise<void> {
  const completions = getCompletions(childId);
  if (completions[lessonId]) return; // replaying keeps the original date
  saveCompletions(childId, {
    ...completions,
    [lessonId]: new Date().toISOString(),
  });
}

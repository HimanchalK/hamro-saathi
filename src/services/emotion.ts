// services/emotion.ts
// Responsibility: the child's most recent answer to the pre-learning
// emotion check.

import { readJSON, writeJSON } from "@/lib/storage";
import type { Emotion, EmotionCheckResult } from "@/types/emotion";

const key = (childId: string) => `hamro:mood:${childId}`;

export async function recordEmotion(
  childId: string,
  emotion: Emotion,
  lessonId?: string,
): Promise<EmotionCheckResult> {
  const result: EmotionCheckResult = {
    child_id: childId,
    emotion,
    noted_at: new Date().toISOString(),
    lesson_id: lessonId,
  };
  writeJSON(key(childId), result);
  return result;
}

export async function getLatestEmotion(
  childId: string,
): Promise<Emotion | null> {
  return (
    readJSON<EmotionCheckResult | null>(key(childId), null)?.emotion ?? null
  );
}

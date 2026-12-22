// types/emotion.ts
// Responsibility: shared types for the pre-learning emotion check.

export type Emotion = "happy" | "neutral" | "sad";

export interface EmotionCheckResult {
  readonly child_id: string;
  readonly emotion: Emotion;
  readonly noted_at: string;
  readonly lesson_id?: string;
}

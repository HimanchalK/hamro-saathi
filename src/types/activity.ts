import type { Localized } from "@/i18n/language";

export type ActivityType =
  | "matching"
  | "counting"
  | "sequencing"
  | "patterns"
  | "shadows";

// 1: starting, 2: practising, 3: exploring. Describes the activity, not the child.
export const LEVELS = [1, 2, 3] as const;
export type Level = (typeof LEVELS)[number];

export interface Lesson {
  id: string;
  activity_type: ActivityType;
  title: Localized;
  description: Localized;
}

export interface LessonItem {
  id: string;
  prompt: Localized;
  note?: Localized;
  image_name: string;
  correct_answer: string;
  options: string[];
  sequence?: string[]; // patterns: the pictures shown before the empty place
  // what each picture shows, keyed by image name
  labels: Readonly<Record<string, Localized>>;
}

export type FeedbackState = "idle" | "correct" | "retry";

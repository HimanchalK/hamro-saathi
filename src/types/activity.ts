import type { Localized } from "@/i18n/language";
import type { InterestTag } from "@/types";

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
  interest_tag: InterestTag | null;
  title: Localized;
  description: Localized;
  sort_order: number;
}

export interface LessonItem {
  id: string;
  lesson_id: string;
  prompt: Localized;
  note?: Localized;
  image_name: string;
  correct_answer: string;
  options: string[];
  sequence?: string[]; // patterns: the pictures shown before the empty place
  // what each picture shows, keyed by image name
  labels: Readonly<Record<string, Localized>>;
  sort_order: number;
}

export type FeedbackState = "idle" | "correct" | "retry";

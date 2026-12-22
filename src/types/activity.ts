import type { Localized } from "@/i18n/language";
import type { InterestTag } from "@/types";

export type ActivityType = "matching" | "counting" | "sequencing";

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
  // what each picture shows, keyed by image name
  labels: Readonly<Record<string, Localized>>;
  sort_order: number;
}

export type FeedbackState = "idle" | "correct" | "retry";

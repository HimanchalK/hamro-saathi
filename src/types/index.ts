import type { Lesson } from "@/types/activity";

// -----------------------------
// Common Types
// -----------------------------

export type Interest = "dinosaur" | "vehicle" | "animal";

export type ActivityType = "matching" | "counting" | "sequencing";

export type ProgressStatus = "locked" | "current" | "completed";

// -----------------------------
// Data Models
// -----------------------------

export type InterestTag = "dinosaur" | "vehicle" | "animal";

export interface Child {
  id: string;
  name: string;
  interest_tag: InterestTag;
  created_at: string;
}

export interface ProgressLesson {
  lesson_id: string;
  status: "locked" | "current" | "completed";
  completed_at: string | null;

  lessons: Lesson;
}
// -----------------------------
// UI Types
// -----------------------------

export interface AccessibilitySettings {
  calmMode: boolean;

  dyslexiaFont: boolean;

  colorblindMode: boolean;

  // Phase 6 additions
  largeText: boolean;
  reduceMotion: boolean;
  muteSounds: boolean;
  highContrast: boolean;
  darkMode: boolean;
}

// types/reward.ts
// Responsibility: shared types for the reward system.

export type RewardId =
  | "first_lesson"
  | "perfect_score"
  | "completed_theme"
  | "streak_3"
  | "explorer";

export type RewardKind =
  | "star" // generic achievement star
  | "badge" // earned badge
  | "celebration"; // on-screen celebration moment

export interface Reward {
  readonly id: RewardId;
  readonly kind: RewardKind;
  readonly title_np: string;
  readonly description_np: string;
  readonly icon: string;
}

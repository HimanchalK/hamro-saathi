// data/interests.ts
// Responsibility: what a child can choose between, and the picture for each.

import type { InterestTag } from "@/types";

export const INTERESTS: readonly { id: InterestTag; picture: string }[] = [
  { id: "dinosaur", picture: "dinosaur/dinosaur1.png" },
  { id: "vehicle", picture: "vehicle/vehicle6.png" },
  { id: "animal", picture: "animal/animal4.png" },
];

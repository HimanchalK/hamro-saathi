// components/day/PlanPicture.tsx
// Responsibility: the picture of a plan item, or nothing for the family's own
// words, and the matching label.

import { DAY_CARDS } from "@/data/cards";
import type { Language } from "@/i18n/language";
import type { PlanItem } from "@/services/plan";

export const planLabel = (item: PlanItem, language: Language) =>
  item.card ? DAY_CARDS[item.card].label[language] : (item.text ?? "");

export function PlanPicture({ item, className }: { item: PlanItem; className: string }) {
  if (!item.card) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is
    <img
      src={`/images/${DAY_CARDS[item.card].image}`}
      alt="" // the label is always next to it
      className={className}
    />
  );
}

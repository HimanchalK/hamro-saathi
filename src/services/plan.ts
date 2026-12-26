// services/plan.ts
// Responsibility: a child's day plan. Nothing in it depends on the clock:
// items are ticked, and cleared again, only by a person.

import { DAY_CARDS, type DayCardId } from "@/data/cards";
import { newId, readJSON, writeJSON } from "@/lib/storage";

export interface PlanItem {
  readonly id: string;
  // a picture card, or the family's own words
  readonly card?: DayCardId;
  readonly text?: string;
  readonly done: boolean;
}

export const MAX_PLAN_ITEMS = 12;
export const MAX_PLAN_TEXT = 40;

const key = (childId: string) => `hamro:plan:${childId}`;

export function getPlan(childId: string): PlanItem[] {
  const saved = readJSON<PlanItem[]>(key(childId), []);
  if (!Array.isArray(saved)) return [];
  // ignore a card this version of the app does not have
  return saved.filter((i) =>
    i?.card === undefined
      ? typeof i?.text === "string" && i.text.trim() !== ""
      : Object.hasOwn(DAY_CARDS, i.card),
  );
}

export function savePlan(childId: string, items: readonly PlanItem[]): void {
  writeJSON(key(childId), items);
}

export function newItem(content: { card: DayCardId } | { text: string }): PlanItem {
  return { id: newId(), done: false, ...content };
}

export function moveItem(
  items: readonly PlanItem[],
  id: string,
  by: -1 | 1,
): PlanItem[] {
  const next = [...items];
  const index = next.findIndex((item) => item.id === id);
  const target = index + by;
  if (!next[index] || !next[target]) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

// The first two that are not done, whatever order things were ticked in.
export function nowAndNext(items: readonly PlanItem[]) {
  const [now, next] = items.filter((item) => !item.done);
  return { now, next };
}

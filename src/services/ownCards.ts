// services/ownCards.ts
// Responsibility: talk cards a family wrote in its own words.

import { newId, readJSON, writeJSON } from "@/lib/storage";

export interface OwnCard {
  readonly id: string;
  readonly text: string;
}

export const MAX_OWN_CARDS = 12;
export const MAX_OWN_TEXT = 60;

const key = (childId: string) => `hamro:cards:${childId}`;

export function getOwnCards(childId: string): OwnCard[] {
  const saved = readJSON<OwnCard[]>(key(childId), []);
  return Array.isArray(saved) ? saved.filter((c) => typeof c?.text === "string") : [];
}

export function addOwnCard(childId: string, text: string): OwnCard[] {
  const cards = getOwnCards(childId);
  const trimmed = text.trim().slice(0, MAX_OWN_TEXT);
  if (!trimmed || cards.length >= MAX_OWN_CARDS) return cards;
  const next = [...cards, { id: newId(), text: trimmed }];
  writeJSON(key(childId), next);
  return next;
}

export function removeOwnCard(childId: string, id: string): OwnCard[] {
  const next = getOwnCards(childId).filter((c) => c.id !== id);
  writeJSON(key(childId), next);
  return next;
}

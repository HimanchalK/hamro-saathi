// services/children.ts
// Responsibility: child profiles saved on this device.

import { newId, readJSON, removeKey, writeJSON } from "@/lib/storage";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getActiveChildId, setActiveChildId } from "@/services/session";
import type { Child, InterestTag } from "@/types";

const KEY = "hamro:children";
export const MAX_NAME_LENGTH = 200;

interface CreateChildData {
  name: string;
  interest_tag: InterestTag;
}

export function saveChild(child: Child): void {
  const children = readJSON<Record<string, Child>>(KEY, {});
  writeJSON(KEY, { ...children, [child.id]: child });
}

export async function createChild(data: CreateChildData): Promise<Child> {
  const child: Child = {
    id: newId(),
    name: data.name.trim().slice(0, MAX_NAME_LENGTH),
    interest_tag: data.interest_tag,
    created_at: new Date().toISOString(),
  };
  saveChild(child);
  return child;
}

export function getInterest(id: string): InterestTag | null {
  return readJSON<Record<string, Child>>(KEY, {})[id]?.interest_tag ?? null;
}

export function setInterest(id: string, interest_tag: InterestTag): void {
  const child = readJSON<Record<string, Child>>(KEY, {})[id];
  if (child) saveChild({ ...child, interest_tag });
}

export async function getChild(id: string): Promise<Child | null> {
  return readJSON<Record<string, Child>>(KEY, {})[id] ?? null;
}

// Real profiles, oldest first. The demo child is not one of them.
export function listChildren(): Child[] {
  return Object.values(readJSON<Record<string, Child>>(KEY, {}))
    .filter((child) => child.id !== DEMO_CHILD_ID)
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

export function renameChild(id: string, name: string): void {
  const child = readJSON<Record<string, Child>>(KEY, {})[id];
  const trimmed = name.trim().slice(0, MAX_NAME_LENGTH);
  if (child && trimmed) saveChild({ ...child, name: trimmed });
}

// The id must be a whole part of the key, so that removing "ab" leaves "abc".
// "streak:" and "mood:" were written by the hackathon version.
export function isKeyOfChild(key: string, id: string): boolean {
  const [first, second, third] = key.split(":");
  return first === "hamro"
    ? third === id
    : (first === "streak" || first === "mood") && second === id;
}

export function removeChildData(id: string): void {
  try {
    Object.keys(window.localStorage)
      .filter((key) => isKeyOfChild(key, id))
      .forEach(removeKey);
  } catch {
    // storage is blocked, so nothing was ever saved
  }
}

// Erases one child and returns the id that is active afterwards.
export function removeChild(id: string): string | null {
  const children = readJSON<Record<string, Child>>(KEY, {});
  delete children[id];
  writeJSON(KEY, children);
  removeChildData(id);

  if (getActiveChildId() !== id) return getActiveChildId();
  const next = listChildren()[0]?.id ?? null;
  setActiveChildId(next);
  return next;
}

// services/children.ts
// Responsibility: child profiles saved on this device.

import { newId, readJSON, writeJSON } from "@/lib/storage";
import type { Child, InterestTag } from "@/types";

const KEY = "hamro:children";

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
    name: data.name.trim(),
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

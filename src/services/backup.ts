// services/backup.ts
// Responsibility: a copy of the children's data as one file, made and read in
// the browser. The file is never sent anywhere. A file that is opened is not
// trusted: it is checked completely before anything on the device changes.

import { readJSON, writeJSON } from "@/lib/storage";
import {
  isKeyOfChild,
  listChildren,
  MAX_NAME_LENGTH,
} from "@/services/children";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getActiveChildId, setActiveChildId } from "@/services/session";
import type { Child, InterestTag } from "@/types";

export const BACKUP_FORMAT = "hamro-saathi-backup";
export const BACKUP_VERSION = 1;
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

const CHILDREN_KEY = "hamro:children";
const INTERESTS: readonly InterestTag[] = ["dinosaur", "vehicle", "animal"];
const CHILD_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const MAX_CHILDREN = 100;

export interface Backup {
  readonly format: typeof BACKUP_FORMAT;
  readonly version: typeof BACKUP_VERSION;
  readonly exportedAt: string;
  readonly activeChildId: string | null;
  readonly children: Readonly<Record<string, Child>>;
  // storage key -> saved value
  readonly data: Readonly<Record<string, unknown>>;
}

type Check = (value: unknown) => boolean;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isText: Check = (v) => typeof v === "string" && v.length <= 2000;
const isTime: Check = (v) => isText(v) && !Number.isNaN(Date.parse(v as string));
const isCount: Check = (v) => Number.isSafeInteger(v) && (v as number) >= 0;

const has = (v: unknown, shape: Record<string, Check>) =>
  isObject(v) &&
  Object.entries(shape).every(([name, check]) => check(v[name]));

// each named count is no larger than the next one
const inOrder = (v: unknown, ...names: string[]) =>
  isObject(v) &&
  names.every((n, i) => i === 0 || Number(v[names[i - 1]]) <= Number(v[n]));

const isListOf = (v: unknown, item: Check) =>
  Array.isArray(v) && v.length <= 1000 && v.every(item);
const isOptionalText: Check = (v) => v === undefined || isText(v);

// Every kind of information saved per child. A new kind must be added here,
// or it is left out of the copy.
const KINDS: Record<string, Check> = {
  sessions: (v) =>
    isListOf(
      v,
      (s) =>
        has(s, {
          lessonId: isText,
          startedAt: isTime,
          endedAt: isTime,
          firstTry: isCount,
          total: (total) => isCount(total) && total !== 0,
        }) && inOrder(s, "firstTry", "total"),
    ),
  progress: (v) => isObject(v) && Object.values(v).every(isTime),
  streak: (v) =>
    has(v, { lastActiveDate: isText, days: isCount, best: isCount }),
  levels: (v) =>
    isObject(v) &&
    Object.values(v).every((l) =>
      has(l, { level: (n) => n === 1 || n === 2 || n === 3, since: isText }),
    ),
  resume: (v) =>
    has(v, { index: isCount, score: isCount, firstTry: isCount }) &&
    inOrder(v, "firstTry", "score", "index"),
  plan: (v) =>
    isListOf(v, (item) =>
      has(item, {
        id: isText,
        done: (done) => typeof done === "boolean",
        card: isOptionalText,
        text: isOptionalText,
      }),
    ),
  cards: (v) => isListOf(v, (card) => has(card, { id: isText, text: isText })),
};

// "hamro:<kind>:<childId>", or "hamro:resume:<childId>:<lesson>:<level>"
function parseKey(key: string): { kind: string; childId: string } | null {
  const [prefix, kind, childId, ...rest] = key.split(":");
  if (prefix !== "hamro" || !Object.hasOwn(KINDS, kind) || !childId) return null;
  const fits =
    kind === "resume"
      ? rest.length === 2 &&
        /^[a-z0-9_-]{1,64}$/.test(rest[0]) &&
        /^[123]$/.test(rest[1])
      : rest.length === 0;
  return fits ? { kind, childId } : null;
}

export function createBackup(): Backup {
  const children = listChildren();
  const ids = new Set(children.map((child) => child.id));
  const data: Record<string, unknown> = {};
  try {
    for (const key of Object.keys(window.localStorage)) {
      const parsed = parseKey(key);
      if (!parsed || !ids.has(parsed.childId)) continue;
      const value = readJSON<unknown>(key, undefined);
      if (value !== undefined && KINDS[parsed.kind](value)) data[key] = value;
    }
  } catch {
    // storage is blocked, so there is nothing to copy
  }
  const active = getActiveChildId();
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    activeChildId: active && ids.has(active) ? active : null,
    children: Object.fromEntries(children.map((child) => [child.id, child])),
    data,
  };
}

// The checked contents of a file, or null if anything in it is unexpected.
export function parseBackup(text: string): Backup | null {
  if (text.length > MAX_BACKUP_BYTES) return null;
  let file: unknown;
  try {
    file = JSON.parse(text);
  } catch {
    return null;
  }
  if (
    !isObject(file) ||
    file.format !== BACKUP_FORMAT ||
    file.version !== BACKUP_VERSION ||
    !isObject(file.children) ||
    !isObject(file.data)
  ) {
    return null;
  }

  const entries = Object.entries(file.children);
  if (entries.length === 0 || entries.length > MAX_CHILDREN) return null;
  const children: Record<string, Child> = {};
  for (const [id, child] of entries) {
    if (
      !CHILD_ID.test(id) ||
      id === DEMO_CHILD_ID ||
      !isObject(child) ||
      child.id !== id ||
      typeof child.name !== "string" ||
      !child.name.trim() ||
      !INTERESTS.includes(child.interest_tag as InterestTag) ||
      !isTime(child.created_at)
    ) {
      return null;
    }
    // only the known fields are kept
    children[id] = {
      id,
      // earlier versions of the app allowed longer names
      name: child.name.trim().slice(0, MAX_NAME_LENGTH),
      interest_tag: child.interest_tag as InterestTag,
      created_at: child.created_at as string,
    };
  }

  // Files from earlier versions can hold a mood, which is no longer kept.
  const data = Object.fromEntries(
    Object.entries(file.data).filter(([key]) => !key.startsWith("hamro:mood:")),
  );
  for (const [key, value] of Object.entries(data)) {
    const parsed = parseKey(key);
    if (
      !parsed ||
      !Object.hasOwn(children, parsed.childId) ||
      !KINDS[parsed.kind](value)
    ) {
      return null;
    }
  }

  const active = file.activeChildId;
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: isTime(file.exportedAt) ? (file.exportedAt as string) : "",
    activeChildId:
      typeof active === "string" && Object.hasOwn(children, active)
        ? active
        : null,
    children,
    data,
  };
}

// Children on this device that opening the file would replace.
export function childrenToReplace(backup: Backup): Child[] {
  return listChildren().filter((child) =>
    Object.hasOwn(backup.children, child.id),
  );
}

// Adds or replaces the children in the file and keeps everyone else. Returns
// false, with the device as it was, if the browser could not store it all.
export function restoreBackup(backup: Backup): boolean {
  const ids = Object.keys(backup.children);
  let before: [string, string][] = [];
  try {
    const storage = window.localStorage;
    before = Object.keys(storage)
      .filter(
        (key) => key === CHILDREN_KEY || ids.some((id) => isKeyOfChild(key, id)),
      )
      .map((key) => [key, storage.getItem(key) as string]);

    for (const [key] of before) {
      if (key !== CHILDREN_KEY) storage.removeItem(key);
    }
    for (const [key, value] of Object.entries(backup.data)) {
      storage.setItem(key, JSON.stringify(value));
    }
    storage.setItem(
      CHILDREN_KEY,
      JSON.stringify({
        ...readJSON<Record<string, Child>>(CHILDREN_KEY, {}),
        ...backup.children,
      }),
    );
  } catch {
    try {
      Object.keys(backup.data).forEach((key) =>
        window.localStorage.removeItem(key),
      );
    } catch {
      // nothing could be written either
    }
    before.forEach(([key, value]) => writeJSON(key, JSON.parse(value)));
    return false;
  }

  const active = getActiveChildId();
  const stillThere = listChildren().some((child) => child.id === active);
  if (!stillThere) setActiveChildId(backup.activeChildId ?? ids[0]);
  return true;
}

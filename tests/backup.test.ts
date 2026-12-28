import { describe, expect, it } from "vitest";
import { getSessions, recordSession } from "@/services/analytics";
import {
  childrenToReplace,
  createBackup,
  parseBackup,
  restoreBackup,
} from "@/services/backup";
import { listChildren, renameChild, saveChild } from "@/services/children";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getPlan } from "@/services/plan";
import { getActiveChildId, setActiveChildId } from "@/services/session";

function child(id: string, name = id) {
  saveChild({ id, name, interest_tag: "animal", created_at: "2026-01-01T00:00:00.000Z" });
}

const session = {
  lessonId: "matching",
  startedAt: "2026-01-02T00:00:00.000Z",
  endedAt: "2026-01-02T00:05:00.000Z",
  firstTry: 3,
  total: 4,
};

const snapshot = () => JSON.stringify(Object.entries(localStorage).sort());

function seed() {
  child("a", "आशा");
  recordSession("a", session);
  localStorage.setItem("hamro:resume:a:matching:2", '{"index":1,"score":1,"firstTry":1}');
  localStorage.setItem("hamro:plan:a", '[{"id":"1","card":"wake-up","done":false}]');
  localStorage.setItem("hamro:cards:a", '[{"id":"1","text":"पानी"}]');
  setActiveChildId("a");
}

describe("backup", () => {
  it("brings everything back on an empty device", () => {
    seed();
    const text = JSON.stringify(createBackup());
    const before = snapshot();
    Object.keys(localStorage).forEach((key) => localStorage.removeItem(key));

    expect(restoreBackup(parseBackup(text)!)).toBe(true);
    expect(snapshot()).toBe(before);
    expect(getActiveChildId()).toBe("a");
    expect(getPlan("a").map((item) => item.card)).toEqual(["wake-up"]);
  });

  it("shortens a long name from an earlier version instead of failing", () => {
    child("a", "x".repeat(300));
    const backup = parseBackup(JSON.stringify(createBackup()));
    expect(backup?.children.a.name).toHaveLength(200);
  });

  it("opens a file from an earlier version without the mood in it", () => {
    seed();
    const good = createBackup();
    const mood = { emotion: "sad", noted_at: "2026-01-02T00:00:00.000Z" };
    const old = { ...good, data: { ...good.data, "hamro:mood:a": mood } };
    expect(parseBackup(JSON.stringify(old))?.data).toEqual(good.data);

    localStorage.setItem("hamro:mood:a", JSON.stringify(mood));
    expect(createBackup().data).toEqual(good.data);
  });

  it("replaces children in the file and keeps the others", () => {
    seed();
    const backup = parseBackup(JSON.stringify(createBackup()))!;
    renameChild("a", "New name");
    recordSession("a", session);
    localStorage.setItem("hamro:mood:a", "{}");
    child("b");
    recordSession("b", session);
    setActiveChildId("b");

    expect(childrenToReplace(backup).map((c) => c.name)).toEqual(["New name"]);
    expect(restoreBackup(backup)).toBe(true);
    expect(listChildren().map((c) => c.name).sort()).toEqual(["b", "आशा"]);
    expect(getSessions("a")).toHaveLength(1);
    expect(getSessions("b")).toHaveLength(1);
    expect(localStorage.getItem("hamro:mood:a")).toBeNull();
    expect(getActiveChildId()).toBe("b");
  });

  it("leaves out the demo child and keys it does not know", () => {
    seed();
    child(DEMO_CHILD_ID);
    recordSession(DEMO_CHILD_ID, session);
    localStorage.setItem("hamro:language", "en");
    localStorage.setItem("hamro:secret:a", "1");
    setActiveChildId(DEMO_CHILD_ID);

    const backup = createBackup();
    expect(Object.keys(backup.children)).toEqual(["a"]);
    expect(backup.activeChildId).toBeNull();
    expect(Object.keys(backup.data).sort()).toEqual([
      "hamro:cards:a",
      "hamro:plan:a",
      "hamro:resume:a:matching:2",
      "hamro:sessions:a",
    ]);
  });

  it("rejects a malformed file without changing anything", () => {
    seed();
    const good = createBackup();
    const a = good.children.a;
    const bad = [
      "not json",
      "null",
      "[]",
      { ...good, format: "other" },
      { ...good, version: 2 },
      { ...good, children: {} },
      { ...good, children: { a: { ...a, interest_tag: "trains" } } },
      { ...good, children: { a: { ...a, name: 5 } } },
      { ...good, children: { a: { ...a, id: "b" } } },
      { ...good, children: { [DEMO_CHILD_ID]: { ...a, id: DEMO_CHILD_ID } } },
      { ...good, data: { "hamro:language": "en" } },
      { ...good, data: { "hamro:sessions:other": [] } },
      { ...good, data: { "hamro:sessions:a": "no" } },
      { ...good, data: { "hamro:sessions:a": [{}] } },
      { ...good, data: { "hamro:sessions:a": [{ ...session, firstTry: 0, total: 0 }] } },
      { ...good, data: { "hamro:sessions:a": [{ ...session, firstTry: 5 }] } },
      { ...good, data: { "hamro:resume:a:matching:1": { index: 1, score: 2, firstTry: 0 } } },
      { ...good, data: { "hamro:resume:a:matching": {} } },
      { ...good, data: { "hamro:plan:a": "text" } },
      { ...good, data: { "hamro:plan:a": [{ id: "1" }] } },
      { ...good, data: { "hamro:cards:a": [{ id: "1", text: 5 }] } },
    ];
    const before = snapshot();
    for (const file of bad) {
      expect(parseBackup(typeof file === "string" ? file : JSON.stringify(file))).toBeNull();
    }
    expect(parseBackup(`${JSON.stringify(good)}${" ".repeat(6 * 1024 * 1024)}`)).toBeNull();
    expect(snapshot()).toBe(before);
  });

  it("puts everything back if the browser cannot store the file", () => {
    seed();
    const backup = createBackup();
    renameChild("a", "Kept");
    const before = snapshot();
    const set = localStorage.setItem;
    Object.defineProperty(localStorage, "setItem", {
      configurable: true,
      value(key: string, value: string) {
        if (key === "hamro:children" && value.includes("आशा")) throw new Error("full");
        set.call(this, key, value);
      },
    });
    expect(restoreBackup(backup)).toBe(false);
    delete (localStorage as { setItem?: unknown }).setItem;
    expect(snapshot()).toBe(before);
  });
});

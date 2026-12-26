import { describe, expect, it } from "vitest";
import {
  createChild,
  listChildren,
  removeChild,
  renameChild,
  saveChild,
} from "@/services/children";
import { getActiveChildId, setActiveChildId, subscribeToActiveChild } from "@/services/session";
import { DEMO_CHILD_ID } from "@/services/demo";

function child(id: string, day = 1) {
  saveChild({ id, name: id, interest_tag: "animal", created_at: `2026-01-0${day}T00:00:00.000Z` });
}

describe("children", () => {
  it("lists real children only, oldest first, and renames one", async () => {
    child("b", 2);
    child("a", 1);
    child(DEMO_CHILD_ID, 3);
    expect(listChildren().map((c) => c.id)).toEqual(["a", "b"]);
    renameChild("a", "  सीता  ");
    renameChild("b", "   ");
    expect(listChildren().map((c) => c.name)).toEqual(["सीता", "b"]);
    const made = await createChild({ name: " Ram ", interest_tag: "vehicle" });
    expect(listChildren().find((c) => c.id === made.id)?.name).toBe("Ram");
  });

  it("removes only that child's keys, even when one id starts another", () => {
    child("ab", 1);
    child("abc", 2);
    const keys = (id: string) => [
      `hamro:sessions:${id}`,
      `hamro:progress:${id}`,
      `hamro:plan:${id}`,
      `hamro:cards:${id}`,
      `hamro:resume:${id}:matching:1`,
      `streak:${id}`,
      `mood:${id}`,
    ];
    [...keys("ab"), ...keys("abc"), "hamro:language"].forEach((key) => localStorage.setItem(key, "{}"));
    setActiveChildId("abc");

    expect(removeChild("ab")).toBe("abc");
    keys("ab").forEach((key) => expect(localStorage.getItem(key)).toBeNull());
    [...keys("abc"), "hamro:language"].forEach((key) => expect(localStorage.getItem(key)).toBe("{}"));
    expect(listChildren().map((c) => c.id)).toEqual(["abc"]);
  });

  it("activates another child when the active one is removed", () => {
    child("a", 1);
    child("b", 2);
    setActiveChildId("a");
    let told = 0;
    const stop = subscribeToActiveChild(() => told++);
    expect(removeChild("a")).toBe("b");
    expect(getActiveChildId()).toBe("b");
    expect(told).toBe(1);
    expect(removeChild("b")).toBeNull();
    expect(getActiveChildId()).toBeNull();
    stop();
  });
});

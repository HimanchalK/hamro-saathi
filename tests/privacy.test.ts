import { expect, it } from "vitest";
import { forgetMoods } from "@/services/privacy";

it("erases the moods earlier versions saved, and nothing else", () => {
  const kept = ["hamro:sessions:mood", "hamro:progress:a", "hamro:children", "childId"];
  [...kept, "hamro:mood:a", "hamro:mood:b", "mood:a"].forEach((key) => localStorage.setItem(key, "{}"));
  forgetMoods();
  expect(Object.keys(localStorage).sort()).toEqual([...kept].sort());
});

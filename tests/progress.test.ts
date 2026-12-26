import { describe, expect, it } from "vitest";
import { recordSession } from "@/services/analytics";
import { getLevel, getLevelOffer, setLevel } from "@/services/level";
import { completeLesson, getCompletions, getProgress } from "@/services/progress";
import { getPosition, savePosition } from "@/services/resume";
import { getBestStreak, getStreak, recordStreakActivity, saveStreak } from "@/services/streak";
import { daysAgo, localDay } from "@/lib/date";

const CHILD = "child";

function finish(firstTry: number, total = 4) {
  const at = new Date(Date.now() + 1000).toISOString();
  recordSession(CHILD, { lessonId: "matching", startedAt: at, endedAt: at, firstTry, total });
}

describe("progress", () => {
  it("opens lessons in order and keeps finished ones", async () => {
    expect((await getProgress(CHILD))[0].status).toBe("current");
    await completeLesson(CHILD, "matching");
    const first = getCompletions(CHILD).matching;
    await completeLesson(CHILD, "matching");
    const progress = await getProgress(CHILD);
    expect(getCompletions(CHILD).matching).toBe(first);
    expect(progress.map((p) => p.status).slice(0, 3)).toEqual(["completed", "current", "locked"]);
  });

  it("resumes where a child stopped, separately for each level", () => {
    savePosition(CHILD, "matching", 1, { index: 2, score: 2, firstTry: 1 });
    expect(getPosition(CHILD, "matching", 1, 4).index).toBe(2);
    expect(getPosition(CHILD, "matching", 2, 4).index).toBe(0);
    expect(getPosition(CHILD, "matching", 1, 2).index).toBe(0);
  });
});

describe("level offers", () => {
  it("needs two finished lessons and never changes the level itself", () => {
    finish(4);
    expect(getLevelOffer(CHILD, "matching")).toBeNull();
    finish(4);
    expect(getLevelOffer(CHILD, "matching")).toBe(2);
    expect(getLevel(CHILD, "matching")).toBe(1);
  });

  it("can offer the level before, and nothing for mixed lessons", () => {
    setLevel(CHILD, "matching", 2, daysAgo(1).toISOString());
    finish(1);
    finish(4);
    expect(getLevelOffer(CHILD, "matching")).toBeNull();
    finish(1);
    finish(1);
    expect(getLevelOffer(CHILD, "matching")).toBe(1);
  });
});

describe("streak", () => {
  it("counts one per day and never forgets the longest", () => {
    saveStreak(CHILD, { lastActiveDate: localDay(daysAgo(1)), days: 4, best: 4 });
    recordStreakActivity(CHILD);
    recordStreakActivity(CHILD);
    expect(getStreak(CHILD)).toBe(5);
    saveStreak(CHILD, { lastActiveDate: localDay(daysAgo(9)), days: 5, best: 5 });
    expect(getStreak(CHILD)).toBe(0);
    recordStreakActivity(CHILD);
    expect(getStreak(CHILD)).toBe(1);
    expect(getBestStreak(CHILD)).toBe(5);
  });
});

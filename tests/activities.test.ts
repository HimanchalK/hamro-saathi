import { describe, expect, it } from "vitest";
import { LESSONS } from "@/data/lessons";
import { ACHIEVEMENTS, getAchievementProgress } from "@/services/achievement";
import { getLessonItems } from "@/services/lessons";
import { completeLesson } from "@/services/progress";
import { LEVELS } from "@/types/activity";

describe("activities", () => {
  it("gives valid questions for every lesson, interest and level", async () => {
    for (const lesson of LESSONS) {
      for (const interest of ["dinosaur", "vehicle", "animal"]) {
        for (const level of LEVELS) {
          const items = await getLessonItems(lesson.id, interest, level);
          const where = `${lesson.id} ${interest} ${level}`;
          expect(items.length, where).toBeGreaterThan(0);
          for (const item of items) {
            for (const image of [item.image_name, ...item.options, ...(item.sequence ?? [])]) {
              expect(item.labels[image]?.ne, `${item.id} ${image}`).toBeTruthy();
              expect(item.labels[image]?.en, `${item.id} ${image}`).toBeTruthy();
            }
            if (lesson.activity_type === "counting") {
              expect(Number(item.correct_answer)).toBeGreaterThan(0);
            } else if (lesson.activity_type === "sequencing") {
              expect(item.correct_answer).toBe(item.options.join(","));
            } else {
              expect(item.options, item.id).toContain(item.correct_answer);
              expect(new Set(item.options).size, item.id).toBe(item.options.length);
            }
          }
        }
      }
    }
  });

  it("keeps the achievements of a child who finished the first three lessons", async () => {
    for (const id of ["matching", "counting", "sequencing"]) {
      await completeLesson("child", id);
    }
    const progress = getAchievementProgress("child");
    for (const id of ["first_lesson", "completed_theme", "explorer"] as const) {
      expect(progress[id].status).toBe("unlocked");
    }
    expect(progress.all_lessons).toMatchObject({ progress: 3, status: "in_progress" });
    expect(ACHIEVEMENTS.find((a) => a.id === "all_lessons")?.goal).toBe(LESSONS.length);
  });
});

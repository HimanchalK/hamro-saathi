// services/lessons.ts
// Responsibility: serve lessons and turn the JSON datasets into questions.

import counting from "@/data/counting.json";
import matching from "@/data/matching.json";
import sequencing from "@/data/sequencing.json";
import { LESSONS } from "@/data/lessons";
import type { Lesson, LessonItem } from "@/types/activity";

export async function getLessonById(lessonId: string): Promise<Lesson> {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) throw new Error(`Unknown lesson: ${lessonId}`);
  return lesson;
}

export async function getLessonItems(
  lessonId: string,
  interestTag?: string | null,
): Promise<LessonItem[]> {
  const lesson = await getLessonById(lessonId);
  const theme = interestTag ?? "animal";

  const toItem = (
    index: number,
    item: Omit<LessonItem, "id" | "lesson_id" | "sort_order">,
  ): LessonItem => ({
    ...item,
    id: `${lessonId}-${theme}-${index + 1}`,
    lesson_id: lessonId,
    sort_order: index + 1,
  });

  switch (lesson.activity_type) {
    case "matching":
      return matching
        .filter((m) => m.theme === theme)
        .map((m, i) =>
          toItem(i, {
            prompt_np: m.prompt_np,
            image_name: m.image,
            correct_answer: m.correct,
            options: m.options,
          }),
        );
    case "counting":
      return counting
        .filter((c) => c.theme === theme)
        .map((c, i) =>
          toItem(i, {
            prompt_np: c.prompt_np,
            image_name: c.image,
            correct_answer: String(c.target),
            options: [],
          }),
        );
    case "sequencing":
      return sequencing.map((s, i) =>
        toItem(i, {
          prompt_np: s.prompt_np,
          image_name: s.images[0],
          correct_answer: s.images.join(","),
          options: s.images,
        }),
      );
  }
}

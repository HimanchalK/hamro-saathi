// services/lessons.ts
// Responsibility: serve lessons and turn the JSON datasets into questions.

import counting from "@/data/counting.json";
import matching from "@/data/matching.json";
import sequencing from "@/data/sequencing.json";
import { PICTURES } from "@/data/pictures";
import { messages } from "@/i18n/messages";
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
            prompt: {
              ne: messages.ne.activity.matchPrompt,
              en: messages.en.activity.matchPrompt,
            },
            image_name: m.image,
            correct_answer: m.correct,
            options: m.options,
            labels: PICTURES,
          }),
        );
    case "counting":
      return counting
        .filter((c) => c.theme === theme)
        .map((c, i) =>
          toItem(i, {
            prompt: {
              ne: messages.ne.activity.countPrompt(c.target),
              en: messages.en.activity.countPrompt(c.target),
            },
            image_name: c.image,
            correct_answer: String(c.target),
            options: [],
            labels: PICTURES,
          }),
        );
    case "sequencing":
      return sequencing.map((s, i) => {
        const images = s.steps.map((step) => step.image);
        return toItem(i, {
          prompt: s.prompt,
          note: s.note,
          image_name: images[0],
          correct_answer: images.join(","),
          options: images,
          labels: Object.fromEntries(
            s.steps.map((step) => [step.image, step.label]),
          ),
        });
      });
  }
}

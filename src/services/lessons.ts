// services/lessons.ts
// Responsibility: serve lessons and turn the JSON datasets into questions.

import counting from "@/data/counting.json";
import matching from "@/data/matching.json";
import patterns from "@/data/patterns.json";
import sequencing from "@/data/sequencing.json";
import shadows from "@/data/shadows.json";
import { PICTURES } from "@/data/pictures";
import { messages } from "@/i18n/messages";
import { LESSONS } from "@/data/lessons";
import type { Lesson, LessonItem, Level } from "@/types/activity";

export async function getLessonById(lessonId: string): Promise<Lesson> {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) throw new Error(`Unknown lesson: ${lessonId}`);
  return lesson;
}

export async function getLessonItems(
  lessonId: string,
  interestTag: string | null | undefined,
  level: Level,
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
        .filter((m) => m.theme === theme && m.levels.includes(level))
        .map((m, i) =>
          toItem(i, {
            prompt: {
              ne: messages.ne.activity.matchPrompt,
              en: messages.en.activity.matchPrompt,
            },
            image_name: m.image,
            correct_answer: m.correct,
            // the starting level keeps one other picture to choose from
            options:
              level === 1
                ? [m.correct, ...m.options.filter((o) => o !== m.correct).slice(0, 1)]
                : m.options,
            labels: PICTURES,
          }),
        );
    case "counting":
      return counting
        .filter((c) => c.theme === theme && c.level === level)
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
    case "patterns":
      return patterns
        .filter((p) => p.theme === theme && p.level === level)
        .map((p, i) =>
          toItem(i, {
            prompt: {
              ne: messages.ne.activity.patternPrompt,
              en: messages.en.activity.patternPrompt,
            },
            image_name: p.sequence[0],
            sequence: p.sequence,
            correct_answer: p.correct,
            options: p.options,
            labels: PICTURES,
          }),
        );
    case "shadows":
      return shadows
        .filter((s) => s.theme === theme && s.levels.includes(level))
        .map((s, i) =>
          toItem(i, {
            prompt: {
              ne: messages.ne.activity.shadowPrompt,
              en: messages.en.activity.shadowPrompt,
            },
            image_name: s.image,
            correct_answer: s.image,
            options: s.options,
            labels: PICTURES,
          }),
        );
    case "sequencing":
      return sequencing.flatMap((s) => {
        // which of the steps this level uses; a level may leave a sequence out
        const chosen = (s.levels as Partial<Record<Level, number[]>>)[level];
        return chosen
          ? [{ ...s, steps: chosen.map((index) => s.steps[index]) }]
          : [];
      }).map((s, i) => {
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

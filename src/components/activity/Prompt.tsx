// components/activity/Prompt.tsx
// Responsibility: the instruction of a question, and a way to hear it on
// devices that have a voice for the language.

import { ListenButton } from "@/components/speech/ListenButton";
import { useLanguage } from "@/i18n/useLanguage";
import type { LessonItem } from "@/types/activity";

export function Prompt({ item }: { item: LessonItem }) {
  const { language } = useLanguage();
  const text = item.prompt[language];
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <h1 id="activity-prompt" className="text-center text-3xl leading-snug font-semibold sm:text-4xl sm:leading-snug">
        {text}
      </h1>
      <ListenButton text={text} />
    </div>
  );
}

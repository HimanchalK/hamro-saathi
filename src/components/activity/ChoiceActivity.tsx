// components/activity/ChoiceActivity.tsx
// Responsibility: the shared shape of "choose one picture" questions: the
// instruction, what to look at, the choices and an optional hint.

import { useState, type ReactNode } from "react";
import { Hint } from "@/components/activity/Hint";
import { ImageOption } from "@/components/activity/ImageOption";
import { Prompt } from "@/components/activity/Prompt";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";
import { shuffle } from "@/lib/shuffle";
import type { LessonItem } from "@/types/activity";

export interface ChoiceProps {
  item: LessonItem;
  onAnswer: (isCorrect: boolean) => void;
}

export function ChoiceActivity({
  item,
  onAnswer,
  children,
}: ChoiceProps & { children: ReactNode }) {
  const { language, t } = useLanguage();
  const [hinted, setHinted] = useState(false);
  // The datasets may list the correct picture first, so mix the choices up.
  const [options] = useState(() => shuffle(item.options));

  return (
    <div className="flex flex-1 flex-col items-center gap-6 pt-2 sm:pt-8 sm:gap-8">
      <Prompt item={item} />

      {children}

      <div
        className={cn(
          "grid w-full max-w-sm grid-cols-2 gap-3 sm:max-w-md sm:gap-4",
          options.length === 3 && "sm:max-w-xl sm:grid-cols-3",
          options.length === 4 && "md:max-w-3xl md:grid-cols-4",
        )}
      >
        {options.map((option) => (
          <ImageOption
            key={option}
            imageName={option}
            label={item.labels[option][language]}
            hinted={hinted && option === item.correct_answer}
            onSelect={() => onAnswer(option === item.correct_answer)}
          />
        ))}
      </div>

      <Hint
        text={
          hinted
            ? t.activity.matchHint(item.labels[item.correct_answer][language])
            : null
        }
        onAsk={() => setHinted(true)}
      />
    </div>
  );
}

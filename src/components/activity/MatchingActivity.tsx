import { useLanguage } from "@/i18n/useLanguage";
import { useState } from "react";
import { shuffle } from "@/lib/shuffle";
import { LessonItem } from "@/types/activity";
import { Hint } from "@/components/activity/Hint";
import { ImageOption } from "@/components/activity/ImageOption";

interface MatchingActivityProps {
  item: LessonItem;
  onAnswer: (isCorrect: boolean) => void;
}

export function MatchingActivity({ item, onAnswer }: MatchingActivityProps) {
  const { language, t } = useLanguage();
  // The datasets list the correct picture first, so mix the choices up.
  const [hinted, setHinted] = useState(false);
  const [options] = useState(() => shuffle(item.options));

  return (
    <div className="flex flex-col items-center gap-8 flex-1 justify-center">
      <h1 id="activity-prompt" className="text-2xl text-center">
        {item.prompt[language]}
      </h1>

      <img
        src={`/images/${item.image_name}`}
        alt={item.labels[item.image_name][language]}
        className="w-40 h-40 object-contain"
      />

      <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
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

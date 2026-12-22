import { useLanguage } from "@/i18n/useLanguage";
import { useState } from "react";
import { LessonItem } from "@/types/activity";
import { CountDisplay } from "@/components/activity/CountDisplay";

interface CountingActivityProps {
  item: LessonItem;
  onAnswer: (isCorrect: boolean) => void;
}

export function CountingActivity({ item, onAnswer }: CountingActivityProps) {
  const { language, t } = useLanguage();
  const [count, setCount] = useState(0);
  const target = Number(item.correct_answer);

  const handleTap = () => {
    if (count >= target) return; // no over-counting once reached

    const next = count + 1;
    setCount(next);

    if (next === target) {
      onAnswer(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 flex-1 justify-center">
      <h1 id="activity-prompt" className="text-2xl text-center">
        {item.prompt[language]}
      </h1>

      <CountDisplay count={count} target={target} />

      <button
        type="button"
        aria-label={t.activity.countAction(
          item.labels[item.image_name][language],
        )}
        onClick={handleTap}
        className="rounded-2xl p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring active:scale-95 transition-transform"
      >
        <img
          src={`/images/${item.image_name}`}
          alt=""
          className="w-40 h-40 object-contain"
        />
      </button>
    </div>
  );
}

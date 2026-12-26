import { Prompt } from "@/components/activity/Prompt";
import { useLanguage } from "@/i18n/useLanguage";
import { formatNumber } from "@/i18n/format";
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
    <div className="flex flex-1 flex-col items-center gap-5 pt-2 sm:pt-8 sm:gap-8">
      <Prompt item={item} />

      {/* one place per thing to count, in rows of five; the status says it aloud */}
      <div
        aria-hidden="true"
        className="grid w-full justify-center gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${Math.min(target, 5)}, minmax(0, 3.5rem))`,
        }}
      >
        {Array.from({ length: target }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className="aspect-square w-full rounded-xl border-2 border-border bg-card p-1">
              {i < count ? (
                <img
                  src={`/images/${item.image_name}`}
                  alt=""
                  className="h-full w-full object-contain"
                />
              ) : null}
            </div>
            <span className="min-h-7 text-lg font-medium">
              {i < count ? formatNumber(i + 1, language) : null}
            </span>
          </div>
        ))}
      </div>

      <CountDisplay count={count} target={target} />

      <button
        type="button"
        aria-label={t.activity.countAction(
          item.labels[item.image_name][language],
        )}
        onClick={handleTap}
        className="rounded-3xl border-2 border-primary bg-learn-soft p-4 outline-none hover:border-foreground focus-visible:ring-3 focus-visible:ring-ring active:scale-95 transition-transform"
      >
        <img
          src={`/images/${item.image_name}`}
          alt=""
          className="picture-surface size-36 rounded-2xl object-contain p-2 sm:size-40"
        />
      </button>
    </div>
  );
}

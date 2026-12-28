// components/emotion/EmotionCheck.tsx
// Responsibility: optional question about how the child feels. Skippable.
// Big, gentle tap targets (>=48px), reduced-motion aware, and screen-reader
// friendly. The answer is not saved: it is only a moment to stop and notice.

import { useLanguage } from "@/i18n/useLanguage";
import { useState } from "react";
import { Face } from "@/components/emotion/Face";
import { cn } from "@/lib/utils";
import type { Emotion } from "@/types/emotion";

interface EmotionCheckProps {
  onDone: () => void;
  className?: string;
}

const OPTIONS: readonly Emotion[] = ["happy", "neutral", "sad"];

export function EmotionCheck({
  onDone,
  className,
}: EmotionCheckProps) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Emotion | null>(null);

  return (
    <main
      className={cn(
        "flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-6 text-center",
        className,
      )}
    >
      <div className="space-y-2">
        <p className="text-base font-medium text-muted-foreground">
          {t.activity.moodIntro}
        </p>
        <h1 className="text-3xl leading-snug font-semibold text-foreground sm:text-4xl sm:leading-snug">
          {t.activity.moodQuestion}
        </h1>
      </div>

      <div className="grid w-full max-w-lg grid-cols-3 gap-3 sm:gap-4">
        {OPTIONS.map((id) => {
          const active = selected === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(id)}
              className={cn(
                "flex min-h-36 flex-col sm:min-h-44 items-center justify-center gap-2 rounded-2xl bg-card ring-1 ring-border transition-all",
                "hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
                active && "bg-learn-soft ring-4 ring-primary",
              )}
            >
              <Face emotion={id} className="size-16 sm:size-20" />
              <span className="text-lg font-medium text-foreground">{t.activity.moods[id]}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          disabled={!selected}
          onClick={onDone}
          className="h-14 min-w-56 rounded-2xl bg-primary px-6 text-lg font-medium text-primary-foreground transition-all hover:bg-primary/95 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-px disabled:opacity-50"
        >
          {t.common.continue}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="h-12 min-w-56 rounded-2xl px-6 text-base text-foreground underline underline-offset-4 transition-all hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          {t.activity.skip}
        </button>
      </div>
    </main>
  );
}

// components/activity/LevelOffer.tsx
// Responsibility: ask the child, after a finished lesson, whether the next one
// may be different. It reads the same whether the change adds or removes
// something, and it can be ignored.

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import type { ActivityType, Level } from "@/types/activity";

const BUTTON =
  "min-h-12 rounded-2xl border border-border px-5 py-3 text-base text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

interface LevelOfferProps {
  activity: ActivityType;
  current: Level;
  offered: Level;
  onAccept: () => void;
}

export function LevelOffer({
  activity,
  current,
  offered,
  onAccept,
}: LevelOfferProps) {
  const { t } = useLanguage();
  const [chosen, setChosen] = useState<Level | null>(null);

  // Focus the question, not a button, so a stray key press cannot answer it.
  // After an answer the buttons are gone, so focus moves to the confirmation.
  const textRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    textRef.current?.focus();
  }, [chosen]);

  const about = (level: Level) =>
    `${t.activities[activity]}: ${t.levels.about[activity][level]}`;

  return (
    <section
      aria-labelledby="level-offer"
      className="w-full max-w-sm space-y-4 rounded-2xl bg-card p-5 ring-1 ring-border"
    >
      {chosen === null ? (
        <>
          <div className="space-y-1">
            <h2 id="level-offer" className="text-lg font-medium">
              {t.levels.offerTitle}
            </h2>
            <p ref={textRef} tabIndex={-1} className="outline-none">
              {about(offered)}
            </p>
          </div>
          <div className="grid gap-3">
            <button
              type="button"
              className={BUTTON}
              onClick={() => {
                onAccept();
                setChosen(offered);
              }}
            >
              {t.levels.accept}
            </button>
            <button
              type="button"
              className={BUTTON}
              onClick={() => setChosen(current)}
            >
              {t.levels.keep}
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-1">
          <h2 id="level-offer" className="text-lg font-medium">
            {t.levels.nextTime}
          </h2>
          <p ref={textRef} tabIndex={-1} className="outline-none">
            {about(chosen)}
          </p>
          <p className="text-base text-muted-foreground">
            {t.levels.changeLater}
          </p>
        </div>
      )}
    </section>
  );
}

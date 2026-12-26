// components/activity/CompletionScreen.tsx
// Responsibility: shown once a lesson is finished. Adds a gentle reward
// celebration when the child achieved a perfect score, otherwise renders the
// standard completion UI. Uses existing design tokens only.

import { useLanguage } from "@/i18n/useLanguage";
import { useState, type ReactNode } from "react";
import { AchievementNote } from "@/components/achievement/AchievementNote";
import { Celebration } from "@/components/reward/Celebration";
import { StarBurst } from "@/components/reward/StarBurst";
import type { Achievement } from "@/types/achievement";

interface CompletionScreenProps {
  score: number;
  total: number;
  perfect: boolean; // every answer was right on the first try
  achievement: Achievement | null; // unlocked by this lesson
  question: ReactNode; // optional for the child, and takes the focus
  onContinue: () => void;
}

export function CompletionScreen({
  score,
  total,
  perfect,
  achievement,
  question,
  onContinue,
}: CompletionScreenProps) {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  if (perfect && !dismissed) {
    return (
      <Celebration
        title={t.activity.perfect}
        message={t.activity.perfectBody}
        onClose={() => setDismissed(true)}
      />
    );
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 p-6 text-center">
      <StarBurst size={88} className="motion-reduce:animate-none" />
      <h1 className="text-3xl font-semibold font-heading text-foreground">
        {t.activity.done}
      </h1>
      <p className="text-lg text-muted-foreground">
        {t.activity.counted(score, total)}
      </p>
      {achievement ? <AchievementNote achievement={achievement} /> : null}
      {question}
      <button
        type="button"
        autoFocus={!question}
        onClick={onContinue}
        className="h-14 w-full max-w-sm rounded-2xl bg-primary px-5 text-lg text-primary-foreground transition-all hover:bg-primary/95 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-px"
      >
        {t.activity.toDashboard}
      </button>
    </main>
  );
}

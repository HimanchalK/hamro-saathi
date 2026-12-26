// components/activity/FeedbackModal.tsx
// Responsibility: calm "well done" / "try again" message after an answer. The
// activity behind it is inert while this is open, so focus stays here.

import { useLanguage } from "@/i18n/useLanguage";
import { Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FeedbackState } from "@/types/activity";

interface FeedbackModalProps {
  state: FeedbackState;
  onContinue: () => void;
  isSaving?: boolean;
}

export function FeedbackModal({
  state,
  onContinue,
  isSaving,
}: FeedbackModalProps) {
  const { t } = useLanguage();
  if (state === "idle") return null;

  const isCorrect = state === "correct";

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="feedback-message"
      className="fixed inset-0 flex items-end sm:items-center justify-center bg-black/30"
    >
      <div className="bg-card rounded-t-3xl sm:rounded-3xl p-6 pb-8 w-full sm:max-w-md sm:p-8 flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className={cn(
            "grid size-20 place-items-center rounded-full",
            isCorrect ? "bg-primary text-primary-foreground" : "bg-learn-soft text-learn",
          )}
        >
          {isCorrect ? <Check className="size-11" strokeWidth={3} /> : <RotateCcw className="size-10" />}
        </span>
        <p id="feedback-message" className="text-center font-heading text-3xl leading-snug font-semibold">
          {isCorrect ? t.activity.correct : t.activity.retry}
        </p>
        <Button
          size="lg"
          autoFocus
          onClick={onContinue}
          disabled={isSaving}
          className="w-full text-xl"
        >
          {isSaving ? "..." : isCorrect ? t.activity.next : t.activity.tryAgain}
        </Button>
      </div>
    </div>
  );
}

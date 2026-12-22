// components/activity/FeedbackModal.tsx
// Responsibility: calm "well done" / "try again" message after an answer. The
// activity behind it is inert while this is open, so focus stays here.

import { useLanguage } from "@/i18n/useLanguage";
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
      className="fixed inset-0 flex items-end sm:items-center justify-center bg-black/20"
    >
      <div className="bg-card rounded-t-3xl sm:rounded-3xl p-6 w-full sm:max-w-sm flex flex-col items-center gap-4">
        <p className="text-3xl" aria-hidden="true">
          {isCorrect ? "🎉" : "🙂"}
        </p>
        <p id="feedback-message" className="text-xl text-center">
          {isCorrect ? t.activity.correct : t.activity.retry}
        </p>
        <button
          type="button"
          autoFocus
          onClick={onContinue}
          disabled={isSaving}
          className="w-full py-4 rounded-2xl bg-primary text-primary-foreground text-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {isSaving ? "..." : isCorrect ? t.activity.next : t.activity.tryAgain}
        </button>
      </div>
    </div>
  );
}

// useActivity.ts
import { useState } from "react";
import { LessonItem, FeedbackState } from "@/types/activity";

export function useActivityEngine(
  items: LessonItem[],
  onComplete: (result: { firstTry: number; total: number }) => void,
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(false);
  const [firstTry, setFirstTry] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>("idle");

  const currentItem = items[currentIndex];
  const totalItems = items.length;
  const isLastItem = currentIndex === totalItems - 1;

  function submitAnswer(isCorrect: boolean) {
    if (isCorrect) {
      setScore((s) => s + 1);
      if (!missed) setFirstTry((n) => n + 1);
      setFeedback("correct");
    } else {
      // No penalties — just prompt a retry, score untouched
      setMissed(true);
      setFeedback("retry");
    }
  }

  function nextQuestion() {
    if (feedback === "retry") {
      // let them try the same question again
      setFeedback("idle");
      return;
    }

    setFeedback("idle");
    setMissed(false);
    if (isLastItem) {
      onComplete({ firstTry, total: totalItems });
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  return {
    currentItem,
    currentIndex,
    totalItems,
    score,
    firstTry,
    feedback,
    submitAnswer,
    nextQuestion,
  };
}

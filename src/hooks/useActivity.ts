// useActivity.ts
import { useState } from "react";
import { LessonItem, FeedbackState } from "@/types/activity";
import type { LessonPosition } from "@/services/resume";

export function useActivityEngine(
  items: LessonItem[],
  start: LessonPosition,
  onAdvance: (position: LessonPosition) => void,
  onComplete: (result: { firstTry: number; total: number }) => void,
) {
  const [currentIndex, setCurrentIndex] = useState(start.index);
  const [score, setScore] = useState(start.score);
  const [missed, setMissed] = useState(false);
  const [firstTry, setFirstTry] = useState(start.firstTry);
  const [feedback, setFeedback] = useState<FeedbackState>("idle");

  const totalItems = items.length;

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
    if (currentIndex === totalItems - 1) {
      onComplete({ firstTry, total: totalItems });
    } else {
      setCurrentIndex(currentIndex + 1);
      onAdvance({ index: currentIndex + 1, score, firstTry });
    }
  }

  return {
    currentItem: items[currentIndex],
    currentIndex,
    totalItems,
    score,
    firstTry,
    feedback,
    submitAnswer,
    nextQuestion,
  };
}

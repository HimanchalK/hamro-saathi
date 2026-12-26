// components/activity/LessonPlayer.tsx
// Responsibility: run one lesson from its first (or resumed) question to the
// completion screen, and save the result. Nothing here moves on by itself.

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CompletionScreen } from "@/components/activity/CompletionScreen";
import { CountingActivity } from "@/components/activity/CountingActivity";
import { FeedbackModal } from "@/components/activity/FeedbackModal";
import { LevelOffer } from "@/components/activity/LevelOffer";
import { MatchingActivity } from "@/components/activity/MatchingActivity";
import { PatternActivity } from "@/components/activity/PatternActivity";
import { ProgressBar } from "@/components/activity/ProgressBar";
import { SequencingActivity } from "@/components/activity/SequencingActivity";
import { ShadowActivity } from "@/components/activity/ShadowActivity";
import { TakeBreakLink } from "@/components/activity/TakeBreakLink";
import { useActivityEngine } from "@/hooks/useActivity";
import { useAudio } from "@/hooks/useAudio";
import { getUnlockedAchievements } from "@/services/achievement";
import { recordSession } from "@/services/analytics";
import { getLevelOffer, setLevel } from "@/services/level";
import { completeLesson } from "@/services/progress";
import { clearPosition, getPosition, savePosition } from "@/services/resume";
import { recordStreakActivity } from "@/services/streak";
import type { Achievement } from "@/types/achievement";
import type { Lesson, LessonItem, Level } from "@/types/activity";

interface LessonPlayerProps {
  childId: string;
  lesson: Lesson;
  level: Level;
  items: LessonItem[];
}

export function LessonPlayer({
  childId,
  lesson,
  level,
  items,
}: LessonPlayerProps) {
  const router = useRouter();
  const audio = useAudio();
  const [startedAt] = useState(() => new Date().toISOString());
  const [start] = useState(() =>
    getPosition(childId, lesson.id, level, items.length),
  );
  const [isComplete, setIsComplete] = useState(false);
  const [offeredLevel, setOfferedLevel] = useState<Level | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] =
    useState<Achievement | null>(null);

  const handleComplete = async (result: {
    firstTry: number;
    total: number;
  }) => {
    setIsSaving(true);
    try {
      const before = getUnlockedAchievements(childId);

      await completeLesson(childId, lesson.id);
      clearPosition(childId, lesson.id, level);
      recordStreakActivity(childId);
      recordSession(childId, {
        lessonId: lesson.id,
        startedAt,
        endedAt: new Date().toISOString(),
        ...result,
      });

      const offer = getLevelOffer(childId, lesson.id);
      if (offer) {
        // Asking starts the count again, so a child who ignores the question
        // is not asked after every lesson.
        setLevel(childId, lesson.id, level);
        setOfferedLevel(offer);
      }

      // Celebrate only what this lesson unlocked, not earlier achievements.
      const unlocked = getUnlockedAchievements(childId).find(
        (a) => !before.some((b) => b.id === a.id),
      );
      if (unlocked) setUnlockedAchievement(unlocked);

      audio.finish();
      setIsComplete(true);
    } catch (err) {
      console.error("Failed to complete lesson", err);
    } finally {
      setIsSaving(false);
    }
  };

  const engine = useActivityEngine(
    items,
    start,
    (position) => savePosition(childId, lesson.id, level, position),
    handleComplete,
  );

  const handleAnswer = (isCorrect: boolean) => {
    engine.submitAnswer(isCorrect);
    if (isCorrect) {
      audio.success();
    } else {
      audio.retry();
    }
  };

  // After each answer (and when the lesson opens) the focused button is gone,
  // so move focus to the activity, which announces the current question.
  const activityRef = useRef<HTMLElement>(null);
  const isAnswering = engine.feedback === "idle";
  useEffect(() => {
    if (isAnswering) activityRef.current?.focus();
  }, [isAnswering]);

  if (isComplete) {
    return (
      <CompletionScreen
        score={engine.score}
        total={engine.totalItems}
        perfect={engine.firstTry === engine.totalItems}
        achievement={unlockedAchievement}
        question={
          offeredLevel ? (
            <LevelOffer
              activity={lesson.activity_type}
              current={level}
              offered={offeredLevel}
              onAccept={() => setLevel(childId, lesson.id, offeredLevel)}
            />
          ) : null
        }
        onContinue={() => router.push("/dashboard")}
      />
    );
  }

  const Question = {
    matching: MatchingActivity,
    counting: CountingActivity,
    sequencing: SequencingActivity,
    patterns: PatternActivity,
    shadows: ShadowActivity,
  }[lesson.activity_type];

  return (
    <>
      <main
        ref={activityRef}
        tabIndex={-1}
        aria-labelledby="activity-prompt"
        inert={!isAnswering}
        className="mx-auto flex min-h-screen w-full max-w-5xl flex-col p-4 outline-none sm:px-6 sm:py-6"
      >
        <div className="mb-6 flex items-center gap-4">
          <ProgressBar
            current={engine.currentIndex}
            total={engine.totalItems}
          />
          <TakeBreakLink />
        </div>

        <Question
          key={engine.currentItem.id}
          item={engine.currentItem}
          onAnswer={handleAnswer}
        />
      </main>

      <FeedbackModal
        state={engine.feedback}
        onContinue={engine.nextQuestion}
        isSaving={isSaving}
      />
    </>
  );
}

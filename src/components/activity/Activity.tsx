"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLesson } from "@/hooks/useLesson";
import { useActivityEngine } from "@/hooks/useActivity";
import { useAudio } from "@/hooks/useAudio";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { recordSession } from "@/services/analytics";
import { recordStreakActivity } from "@/services/streak";
import { completeLesson } from "@/services/progress";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { FeedbackModal } from "@/components/activity/FeedbackModal";
import { CompletionScreen } from "@/components/activity/CompletionScreen";
import { ProgressBar } from "@/components/activity/ProgressBar";
import { MatchingActivity } from "@/components/activity/MatchingActivity";
import { CountingActivity } from "@/components/activity/CountingActivity";
import { SequencingActivity } from "./SequencingActivity";
import { AchievementPopup } from "@/components/achievement/AchievementPopup";
import { getUnlockedAchievements } from "@/services/achievement";
import type { Achievement } from "@/types/achievement";
import { EmotionCheck } from "@/components/emotion/EmotionCheck";
import { recordEmotion } from "@/services/emotion";
import { getChild } from "@/services/children";

interface ActivityProps {
  lessonId: string;
  skipEmotionCheck?: boolean;
}

export function Activity({
  lessonId,
  skipEmotionCheck = false,
}: ActivityProps) {
  const router = useRouter();
  const [isComplete, setIsComplete] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] =
    useState<Achievement | null>(null);
  const [emotionDone, setEmotionDone] = useState(skipEmotionCheck);

  const [startedAt, setStartedAt] = useState<string | null>(null);
  const childId = useActiveChildId();
  const [interestTag, setInterestTag] = useState<string | null | undefined>(
    undefined,
  );

  useEffect(() => {
    if (childId === undefined) return; // still hydrating
    if (childId === null) {
      router.replace("/onboarding");
      return;
    }
    let cancelled = false;
    getChild(childId).then((child) => {
      if (cancelled) return;
      if (child) setInterestTag(child.interest_tag);
      else router.replace("/onboarding");
    });
    return () => {
      cancelled = true;
    };
  }, [childId, router]);

  const { lesson, items, loading, error } = useLesson(lessonId, interestTag);
  const audio = useAudio();

  const handleLessonComplete = async ({
    firstTry,
    total,
  }: {
    firstTry: number;
    total: number;
  }) => {
    if (!childId) return;
    setIsSaving(true);
    try {
      const before = getUnlockedAchievements(childId);
      const endedAt = new Date().toISOString();

      await completeLesson(childId, lessonId);
      recordStreakActivity(childId);
      recordSession(childId, {
        lessonId,
        startedAt: startedAt ?? endedAt,
        endedAt,
        firstTry,
        total,
      });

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

  const engine = useActivityEngine(items, handleLessonComplete);

  const handleAnswer = (isCorrect: boolean) => {
    engine.submitAnswer(isCorrect);
    if (isCorrect) {
      audio.success();
    } else {
      audio.retry();
    }
  };

  if (loading || !childId) return <LoadingScreen />;
  if (error || !lesson) return <p>Something went wrong loading this lesson.</p>;
  if (items.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-3">
          <h2 className="text-xl font-semibold">No activity data available</h2>

          <p className="text-muted-foreground">
            This lesson has no questions yet.
          </p>
        </div>
      </div>
    );
  }

  if (!emotionDone) {
    return (
      <EmotionCheck
        onChoose={async (emotion) => {
          await recordEmotion(childId, emotion, lessonId);
          setStartedAt(new Date().toISOString());
          setEmotionDone(true);
        }}
      />
    );
  }

  if (isComplete) {
    return (
      <>
        <CompletionScreen
          score={engine.score}
          total={engine.totalItems}
          perfect={engine.firstTry === engine.totalItems}
          onContinue={() => router.push("/dashboard")}
        />
        {unlockedAchievement && (
          <AchievementPopup
            achievement={unlockedAchievement}
            onClose={() => setUnlockedAchievement(null)}
          />
        )}
      </>
    );
  }

  return (
    <div className="flex flex-col min-h-screen p-4">
      <ProgressBar current={engine.currentIndex} total={engine.totalItems} />

      {engine.currentItem && lesson.activity_type === "matching" && (
        <MatchingActivity
          key={engine.currentItem.id}
          item={engine.currentItem}
          onAnswer={handleAnswer}
        />
      )}

      {engine.currentItem && lesson.activity_type === "counting" && (
        <CountingActivity
          key={engine.currentItem.id}
          item={engine.currentItem}
          onAnswer={handleAnswer}
        />
      )}

      {engine.currentItem && lesson.activity_type === "sequencing" && (
        <SequencingActivity
          key={engine.currentItem.id}
          item={engine.currentItem}
          onAnswer={handleAnswer}
        />
      )}

      <FeedbackModal
        state={engine.feedback}
        onContinue={engine.nextQuestion}
        isSaving={isSaving}
      />

      {unlockedAchievement && (
        <AchievementPopup
          achievement={unlockedAchievement}
          onClose={() => setUnlockedAchievement(null)}
        />
      )}
    </div>
  );
}

// components/activity/Activity.tsx
// Responsibility: open a lesson for the active child: load it, offer the
// optional mood question, then hand over to LessonPlayer.

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { buttonVariants } from "@/components/ui/button";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { LessonPlayer } from "@/components/activity/LessonPlayer";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { EmotionCheck } from "@/components/emotion/EmotionCheck";
import { recordEmotion } from "@/services/emotion";
import { getInterest } from "@/services/children";
import { getLessonById, getLessonItems } from "@/services/lessons";
import { getLevel } from "@/services/level";

export function Activity({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const childId = useActiveChildId();

  useEffect(() => {
    if (childId === null) router.replace("/onboarding");
  }, [childId, router]);

  if (!childId) return <LoadingScreen />;
  // The key starts the lesson afresh if another tab switches to a different
  // child, so one child's answers are never saved for another.
  return (
    <ActivityForChild
      key={`${childId}/${lessonId}`}
      childId={childId}
      lessonId={lessonId}
    />
  );
}

function ActivityForChild({
  childId,
  lessonId,
}: {
  childId: string;
  lessonId: string;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const [emotionDone, setEmotionDone] = useState(false);
  // Read once on opening, so choosing another level at the end of a lesson
  // applies to the next one and not to the screen the child is looking at.
  const [{ interest, level, items }] = useState(() => {
    const interest = getInterest(childId);
    const level = getLevel(childId, lessonId);
    return { interest, level, items: getLessonItems(lessonId, interest, level) };
  });
  const lesson = getLessonById(lessonId);

  // no such child on this device
  useEffect(() => {
    if (!interest) router.replace("/onboarding");
  }, [interest, router]);

  if (!interest) return <LoadingScreen />;
  if (!lesson || items.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
        <h1 className="text-xl font-semibold">
          {!lesson ? t.activity.failed : t.activity.empty}
        </h1>
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          {t.activity.toDashboard}
        </Link>
      </main>
    );
  }

  if (!emotionDone) {
    return (
      <EmotionCheck
        onChoose={async (emotion) => {
          await recordEmotion(childId, emotion, lessonId);
          setEmotionDone(true);
        }}
        onSkip={() => setEmotionDone(true)}
      />
    );
  }

  return (
    <LessonPlayer
      childId={childId}
      lesson={lesson}
      level={level}
      items={items}
    />
  );
}

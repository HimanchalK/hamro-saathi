// components/activity/Activity.tsx
// Responsibility: open a lesson for the active child: load it, offer the
// optional mood question, then hand over to LessonPlayer.

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { buttonVariants } from "@/components/ui/button";
import { useLesson } from "@/hooks/useLesson";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { LessonPlayer } from "@/components/activity/LessonPlayer";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { EmotionCheck } from "@/components/emotion/EmotionCheck";
import { recordEmotion } from "@/services/emotion";
import { getChild } from "@/services/children";
import { getLevel } from "@/services/level";
import type { Level } from "@/types/activity";

export function Activity({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const childId = useActiveChildId();

  useEffect(() => {
    if (childId === null) router.replace("/onboarding");
  }, [childId, router]);

  if (!childId) return <LoadingScreen />;
  // The key starts the lesson afresh if another tab switches to a different
  // child, so one child's answers are never saved for another.
  return <ActivityForChild key={childId} childId={childId} lessonId={lessonId} />;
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
  const [setup, setSetup] = useState<{
    interestTag: string | null;
    level: Level;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    getChild(childId).then((child) => {
      if (cancelled) return;
      if (child) {
        setSetup({
          interestTag: child.interest_tag,
          level: getLevel(childId, lessonId),
        });
      } else {
        router.replace("/onboarding");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [childId, lessonId, router]);

  const { lesson, items, loading, error } = useLesson(
    lessonId,
    setup?.interestTag,
    setup?.level ?? 1,
  );

  if (loading || !setup) return <LoadingScreen />;
  if (error || !lesson || items.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
        <h1 className="text-xl font-semibold">
          {error || !lesson ? t.activity.failed : t.activity.empty}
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
      level={setup.level}
      items={items}
    />
  );
}

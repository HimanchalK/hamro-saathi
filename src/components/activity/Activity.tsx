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

export function Activity({ lessonId }: { lessonId: string }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [emotionDone, setEmotionDone] = useState(false);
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

  if (loading || !childId) return <LoadingScreen />;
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

  return <LessonPlayer childId={childId} lesson={lesson} items={items} />;
}

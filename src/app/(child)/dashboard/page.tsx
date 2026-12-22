"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { getChild } from "@/services/children";
import { getProgress } from "@/services/progress";
import { ACHIEVEMENTS, getAchievementProgress } from "@/services/achievement";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getStreak } from "@/services/streak";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { localDay } from "@/lib/date";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { LessonCard } from "@/components/dashboard/LessonCard";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { ContinueLearning } from "@/components/dashboard/ContinueLearning";
import { TodaysGoal } from "@/components/dashboard/TodaysGoal";
import { LearningStreak } from "@/components/dashboard/LearningStreak";
import { FavouriteInterest } from "@/components/dashboard/FavouriteInterest";
import { RecentAchievement } from "@/components/dashboard/RecentAchievement";
import { AchievementGrid } from "@/components/achievement/AchievementGrid";

import { Achievement } from "@/types/achievement";
import { Child, ProgressLesson } from "@/types";

function countTodayCompleted(progress: ProgressLesson[]): number {
  const today = localDay();
  return progress.filter(
    (p) => p.completed_at !== null && localDay(p.completed_at) === today,
  ).length;
}

function pickRecentUnlocked(
  achievements: readonly Achievement[],
  progress: Record<string, { status: string }>,
): Achievement | undefined {
  for (const a of achievements) {
    if (progress[a.id]?.status === "unlocked") return a;
  }
  return undefined;
}

export default function DashboardPage() {
  const { language, t } = useLanguage();
  const router = useRouter();

  const childId = useActiveChildId();
  const [child, setChild] = useState<Child | null>(null);
  const [progress, setProgress] = useState<ProgressLesson[]>([]);

  useEffect(() => {
    if (childId === undefined) return; // still hydrating
    if (childId === null) {
      router.replace("/onboarding");
      return;
    }

    let cancelled = false;
    (async () => {
      const [childData, progressData] = await Promise.all([
        getChild(childId),
        getProgress(childId),
      ]);
      if (cancelled) return;
      if (!childData) {
        // the saved id points at a profile this device no longer has
        router.replace("/onboarding");
        return;
      }
      setProgress(progressData);
      setChild(childData);
    })();

    return () => {
      cancelled = true;
    };
  }, [router, childId]);

  const handleContinue = useCallback(
    (lessonId: string) => {
      router.push(`/activity/${lessonId}`);
    },
    [router],
  );

  if (!child) {
    return (
      <main className="container mx-auto py-16">
        <p className="text-center text-muted-foreground">
          {t.common.loading}
        </p>
      </main>
    );
  }

  const isDemo = child.id === DEMO_CHILD_ID;
  const completed = progress.filter((l) => l.status === "completed").length;
  const completedToday = countTodayCompleted(progress);
  const streakDays = getStreak(child.id);
  const achievementProgress = getAchievementProgress(child.id);
  const recentAchievement = pickRecentUnlocked(
    ACHIEVEMENTS,
    achievementProgress,
  );

  return (
    <main className="container mx-auto max-w-5xl space-y-8 px-4 py-10">
      {isDemo ? <DemoBanner view="child" /> : null}

      <div className="flex justify-end">
        <LanguageToggle />
      </div>

      <WelcomeBanner name={isDemo ? t.demo.childName : child.name} interest={child.interest_tag} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ProgressCard
          completed={completed}
          total={progress.length}
          className="sm:col-span-2 lg:col-span-2"
        />
        <TodaysGoal completedToday={completedToday} goal={1} />
        <LearningStreak days={streakDays} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ContinueLearning
          progress={progress}
          onContinue={handleContinue}
          className="lg:col-span-2"
        />
        <FavouriteInterest interest={child.interest_tag} />
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.dashboard.lessons}</h2>

        {progress.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {progress.map((item) => (
              <LessonCard
                key={item.lesson_id}
                title={item.lessons.title[language]}
                description={item.lessons.description[language]}
                status={item.status}
                onClick={() => router.push(`/activity/${item.lessons.id}`)}
              />
            ))}
          </div>
        )}
      </section>

      {recentAchievement ? (
        <RecentAchievement
          achievement={recentAchievement}
          progress={achievementProgress[recentAchievement.id]}
        />
      ) : null}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t.dashboard.achievements}</h2>
        <AchievementGrid
          achievements={ACHIEVEMENTS}
          progress={achievementProgress}
        />
      </section>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => router.push("/settings")}
          className="h-12 rounded-2xl border border-border px-5 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          {t.dashboard.settings}
        </button>
      </div>
    </main>
  );
}


// app/(parent)/page.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ChildOverview } from "@/components/parent/ChildOverview";
import { ProgressChart } from "@/components/parent/ProgressChart";
import { WeeklyActivity } from "@/components/parent/WeeklyActivity";
import { StrengthsCard } from "@/components/parent/StrengthsCard";
import { NeedsPracticeCard } from "@/components/parent/NeedsPracticeCard";
import { SavedData } from "@/components/parent/SavedData";
import { OfflineUse } from "@/components/parent/OfflineUse";
import { InterestSettings } from "@/components/settings/InterestSettings";
import { LevelSettings } from "@/components/settings/LevelSettings";
import { InsightsGrid } from "@/components/parent/InsightsGrid";
import { getChild } from "@/services/children";
import { getProgress } from "@/services/progress";
import { getParentInsights } from "@/services/analytics";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getStreak } from "@/services/streak";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import type { Child, ProgressLesson } from "@/types";

export default function ParentPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const childId = useActiveChildId();
  const [data, setData] = useState<{
    child: Child | null;
    progress: ProgressLesson[];
  } | null>(null);

  useEffect(() => {
    if (!childId) return;
    let cancelled = false;
    (async () => {
      const [child, progress] = await Promise.all([
        getChild(childId),
        getProgress(childId),
      ]);
      if (!cancelled) setData({ child, progress });
    })();
    return () => {
      cancelled = true;
    };
  }, [childId]);

  const loading = childId === undefined || (childId !== null && !data);
  const child = childId ? data?.child : null;
  const progress = data?.progress ?? [];

  const completedLessons = progress.filter(
    (p) => p.status === "completed",
  ).length;
  const totalLessons = progress.length;

  if (loading) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-10">
        <p className="text-muted-foreground">{t.common.loading}</p>
      </main>
    );
  }

  if (!child) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-10 space-y-4">
        <h1 className="text-lg font-medium">{t.parent.noChild}</h1>
        <p className="text-muted-foreground">
          {t.parent.noChildBody}
        </p>
        <button
          type="button"
          onClick={() => router.push("/onboarding")}
          className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border px-4 text-sm"
        >
          {t.common.start}
        </button>
      </main>
    );
  }

  const isDemo = child.id === DEMO_CHILD_ID;
  const { weekly, summary, strengths, needsPractice } = getParentInsights(
    child.id,
  );

  return (
    <main className="container mx-auto max-w-5xl space-y-6 px-4 py-10">
      {isDemo ? <DemoBanner view="parent" /> : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border px-4 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
          {t.parent.toHome}
        </button>
        <LanguageToggle />
      </div>

      <div className="space-y-2">
        <p className="text-sm uppercase tracking-wide text-primary">
          {t.parent.label}
        </p>
        <h1 className="text-2xl font-heading font-semibold text-foreground">
          {t.parent.title}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t.parent.basis}
        </p>
      </div>

      <ChildOverview
        child={isDemo ? { ...child, name: t.demo.childName } : child}
        completedLessons={completedLessons}
        totalLessons={totalLessons}
        currentStreak={getStreak(child.id)}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <ProgressChart points={weekly} className="lg:col-span-2" />
        <WeeklyActivity points={weekly} />
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t.parent.insights}</h2>
        <InsightsGrid summary={summary} />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <StrengthsCard strengths={strengths} />
        <NeedsPracticeCard rows={needsPractice} />
      </div>

      <InterestSettings
        key={`interest-${child.id}`}
        childId={child.id}
        onChange={(interest_tag) =>
          setData({ child: { ...child, interest_tag }, progress })
        }
      />

      <LevelSettings key={child.id} childId={child.id} />

      <OfflineUse />

      {isDemo ? null : <SavedData />}
    </main>
  );
}

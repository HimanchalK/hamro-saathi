// app/(parent)/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ChildOverview } from "@/components/parent/ChildOverview";
import { ProgressChart } from "@/components/parent/ProgressChart";
import { WeeklyActivity } from "@/components/parent/WeeklyActivity";
import { StrengthsCard } from "@/components/parent/StrengthsCard";
import { NeedsPracticeCard } from "@/components/parent/NeedsPracticeCard";
import { InsightsGrid } from "@/components/parent/InsightsGrid";
import { getChild } from "@/services/children";
import { getProgress } from "@/services/progress";
import { getParentInsights } from "@/services/analytics";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getStreak } from "@/services/streak";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import type { Child, ProgressLesson } from "@/types";

export default function ParentPage() {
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
        <p className="text-muted-foreground">लोड हुँदैछ...</p>
      </main>
    );
  }

  if (!child) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-10 space-y-4">
        <p className="text-lg font-medium">कुनै बालबालिका फेला परेन।</p>
        <p className="text-muted-foreground">
          अभिभावक ड्यासबोर्ड हेर्नु अघि कृपया पहिले बालबालिकाको प्रोफाइल
          बनाउनुहोस्।
        </p>
        <button
          type="button"
          onClick={() => router.push("/onboarding")}
          className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border px-4 text-sm"
        >
          सुरु गर्नुहोस्
        </button>
      </main>
    );
  }

  const { weekly, summary, strengths, needsPractice } = getParentInsights(
    child.id,
  );

  return (
    <main className="container mx-auto max-w-5xl space-y-6 px-4 py-10">
      {child.id === DEMO_CHILD_ID ? <DemoBanner view="parent" /> : null}

      <div>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border px-4 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          aria-label="Back to home"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
          Back to Home · गृहपृष्ठमा फर्कनुहोस्
        </button>
      </div>

      <div className="space-y-2">
        <p className="text-sm uppercase tracking-wide text-primary">
          Parent Dashboard · अभिभावक ड्यासबोर्ड
        </p>
        <h1 className="text-2xl font-heading font-semibold text-foreground">
          Your child&rsquo;s progress · तपाईंको बालबालिकाको प्रगति
        </h1>
        <p className="text-sm text-muted-foreground">
          Based on the lessons finished on this device. Scores count answers
          that were right on the first try.
        </p>
      </div>

      <ChildOverview
        child={child}
        completedLessons={completedLessons}
        totalLessons={totalLessons}
        currentStreak={getStreak(child.id)}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <ProgressChart points={weekly} className="lg:col-span-2" />
        <WeeklyActivity points={weekly} />
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Insights · इनसाइट्स</h2>
        <InsightsGrid summary={summary} />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <StrengthsCard strengths={strengths} />
        <NeedsPracticeCard rows={needsPractice} />
      </div>
    </main>
  );
}

// app/(parent)/page.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Printer } from "lucide-react";
import { BackupCard } from "@/components/parent/BackupCard";
import { ChildOverview } from "@/components/parent/ChildOverview";
import { ChildrenCard } from "@/components/parent/ChildrenCard";
import { ActivitySummary } from "@/components/parent/ActivitySummary";
import { InsightsGrid } from "@/components/parent/InsightsGrid";
import { OfflineUse } from "@/components/parent/OfflineUse";
import { ParentSection } from "@/components/parent/ParentSection";
import { PrintSummary } from "@/components/parent/PrintSummary";
import { ProgressChart } from "@/components/parent/ProgressChart";
import { RecentLessons } from "@/components/parent/RecentLessons";
import { SavedData } from "@/components/parent/SavedData";
import { InterestSettings } from "@/components/settings/InterestSettings";
import { LevelSettings } from "@/components/settings/LevelSettings";
import { Button, buttonVariants } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import { getChild, listChildren } from "@/services/children";
import { getProgress } from "@/services/progress";
import { getParentInsights } from "@/services/analytics";
import { DEMO_CHILD_ID } from "@/services/demo";
import { getStreak } from "@/services/streak";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import type { Child, ProgressLesson } from "@/types";
import type { ParentInsights } from "@/types/parent";

const SECTIONS = [
  "overview",
  "week",
  "activities",
  "settings",
  "data",
] as const;

interface PageData {
  profiles: Child[];
  shown: {
    child: Child;
    progress: ProgressLesson[];
    insights: ParentInsights;
    streak: number;
  } | null;
}

export default function ParentPage() {
  const { t } = useLanguage();
  const childId = useActiveChildId();
  const [data, setData] = useState<PageData | null>(null);
  // grows when something saved has changed and must be read again
  const [changes, setChanges] = useState(0);
  // grows when a file was opened, so the settings controls start afresh
  const [restores, setRestores] = useState(0);

  useEffect(() => {
    if (childId === undefined) return; // still hydrating
    let cancelled = false;
    (async () => {
      const child = childId ? await getChild(childId) : null;
      const shown = child
        ? {
            child,
            progress: await getProgress(child.id),
            insights: getParentInsights(child.id),
            streak: getStreak(child.id),
          }
        : null;
      if (!cancelled) setData({ profiles: listChildren(), shown });
    })();
    return () => {
      cancelled = true;
    };
  }, [childId, changes, restores]);

  const refresh = () => setChanges((n) => n + 1);

  if (childId === undefined || !data) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-10">
        <p className="text-muted-foreground">{t.common.loading}</p>
      </main>
    );
  }

  const { profiles, shown } = data;
  const isDemo = shown?.child.id === DEMO_CHILD_ID;

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link href="/" className={buttonVariants({ variant: "outline" })}>
        <ArrowLeft aria-hidden="true" strokeWidth={1.5} />
        {t.parent.toHome}
      </Link>
      <LanguageToggle />
    </div>
  );

  // The same cards serve a device with and without a child to show, so that a
  // saved copy can be opened on a new device.
  const deviceData = isDemo ? null : (
    <>
      {profiles.length > 0 ? (
        <ChildrenCard
          profiles={profiles}
          activeId={childId}
          onChange={refresh}
        />
      ) : null}
      <BackupCard
        canSave={profiles.length > 0}
        onRestore={() => setRestores((n) => n + 1)}
      />
    </>
  );

  if (!shown) {
    return (
      <main className="container mx-auto max-w-5xl space-y-6 px-4 py-10">
        {header}
        <div className="space-y-3">
          <h1 className="text-2xl font-semibold">{t.parent.noChild}</h1>
          <p className="text-muted-foreground">{t.parent.noChildBody}</p>
          <Link href="/onboarding" className={buttonVariants()}>
            {t.common.start}
          </Link>
        </div>
        {deviceData}
      </main>
    );
  }

  const { insights, progress, streak } = shown;
  const child = isDemo
    ? { ...shown.child, name: t.demo.childName }
    : shown.child;
  const completedLessons = progress.filter(
    (p) => p.status === "completed",
  ).length;
  const controlsKey = `${child.id}-${restores}`;

  return (
    <main className="container mx-auto max-w-6xl px-4 py-6 sm:py-10 print:max-w-none print:p-0">
      <PrintSummary
        name={child.name}
        completedLessons={completedLessons}
        totalLessons={progress.length}
        insights={insights}
      />

      <div className="print:hidden">
        <div className="mb-8 space-y-6">
          {isDemo ? <DemoBanner view="parent" /> : null}
          {header}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-base text-primary">{t.parent.label}</p>
              <h1 className="text-3xl leading-snug font-semibold text-foreground sm:text-4xl sm:leading-snug">
                {t.parent.title}
              </h1>
              <p className="text-base text-muted-foreground">
                {t.parent.basis}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {isDemo ? null : ( // the demo notice has this link already
                <Link
                  href="/dashboard"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <BookOpen aria-hidden="true" />
                  {t.demo.childView}
                </Link>
              )}
              <Button variant="outline" onClick={() => window.print()}>
                <Printer aria-hidden="true" />
                {t.parent.print.button}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[13rem_1fr] lg:gap-12">
          <nav
            aria-label={t.nav.onThisPage}
            className="lg:sticky lg:top-6 lg:self-start"
          >
            <p className="mb-2 text-base text-muted-foreground">
              {t.nav.onThisPage}
            </p>
            <ul className="flex flex-wrap gap-2 lg:flex-col">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex min-h-11 items-center rounded-xl border border-border bg-card px-4 text-base font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {t.parent.sections[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-12">
            <ParentSection id="overview" title={t.parent.sections.overview}>
              <ChildOverview
                child={child}
                completedLessons={completedLessons}
                totalLessons={progress.length}
                currentStreak={streak}
              />
              <InsightsGrid summary={insights.summary} />
            </ParentSection>

            <ParentSection id="week" title={t.parent.sections.week}>
              <ProgressChart
                points={insights.weekly}
                activeDays={insights.summary.activeDays}
              />
            </ParentSection>

            <ParentSection id="activities" title={t.parent.sections.activities}>
              <ActivitySummary
                rows={insights.activities}
                suggestions={insights.suggestions}
              />
              <RecentLessons lessons={insights.summary.recentSessions} />
            </ParentSection>

            <ParentSection id="settings" title={t.parent.sections.settings}>
              <InterestSettings
                key={`interest-${controlsKey}`}
                childId={child.id}
                onChange={refresh}
              />
              <LevelSettings key={`levels-${controlsKey}`} childId={child.id} />
            </ParentSection>

            <ParentSection id="data" title={t.parent.sections.data}>
              {deviceData}
              <OfflineUse />
              {isDemo ? null : <SavedData />}
            </ParentSection>
          </div>
        </div>
      </div>
    </main>
  );
}

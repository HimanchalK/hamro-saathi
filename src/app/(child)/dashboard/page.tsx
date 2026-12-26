"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Settings } from "lucide-react";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { Achievements } from "@/components/dashboard/Achievements";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import { LessonPath } from "@/components/dashboard/LessonPath";
import { NextLesson } from "@/components/dashboard/NextLesson";
import { Tools } from "@/components/dashboard/Tools";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { buttonVariants } from "@/components/ui/button";
import { INTERESTS } from "@/data/interests";
import { useChild } from "@/hooks/useChild";
import { useLanguage } from "@/i18n/useLanguage";
import { DEMO_CHILD_ID } from "@/services/demo";
import { focusOnOpen } from "@/lib/focusOnOpen";
import { getLevel } from "@/services/level";
import { getProgress } from "@/services/progress";
import { getPosition } from "@/services/resume";
import { getStreak } from "@/services/streak";
import type { ProgressLesson } from "@/types";

export default function DashboardPage() {
  const { t } = useLanguage();
  const child = useChild();
  const childId = child?.id;
  const [progress, setProgress] = useState<ProgressLesson[] | null>(null);

  useEffect(() => {
    if (!childId) return;
    let cancelled = false;
    getProgress(childId).then((found) => {
      if (!cancelled) setProgress(found);
    });
    return () => {
      cancelled = true;
    };
  }, [childId]);

  if (!child || !progress) return <LoadingScreen />;

  const isDemo = child.id === DEMO_CHILD_ID;
  const interest = child.interest_tag;
  const next = progress.find((p) => p.status === "current")?.lesson_id;
  const started =
    next !== undefined &&
    getPosition(child.id, next, getLevel(child.id, next), Infinity).index > 0;

  return (
    <main className="mx-auto w-full max-w-5xl space-y-10 px-4 py-6 sm:py-10">
      {isDemo ? <DemoBanner view="child" /> : null}

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
          <img
            src={`/images/${INTERESTS.find((i) => i.id === interest)?.picture}`}
            alt=""
            className="size-16 shrink-0 object-contain p-1"
          />
          <h1
            ref={focusOnOpen}
            tabIndex={-1}
            className="text-3xl font-semibold wrap-anywhere outline-none sm:text-4xl"
          >
            {t.dashboard.hello(isDemo ? t.demo.childName : child.name)}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/settings" className={buttonVariants({ variant: "outline" })}>
            <Settings aria-hidden="true" />
            {t.dashboard.settings}
          </Link>
          <LanguageToggle />
        </div>
      </header>

      <NextLesson progress={progress} interest={interest} started={started} />
      <Tools />
      <LessonPath progress={progress} interest={interest} />
      <Achievements childId={child.id} streak={getStreak(child.id)} />
    </main>
  );
}

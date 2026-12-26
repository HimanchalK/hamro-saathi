"use client";

import { useEffect, useState } from "react";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { Achievements } from "@/components/dashboard/Achievements";
import { DemoBanner } from "@/components/dashboard/DemoBanner";
import { LessonPath } from "@/components/dashboard/LessonPath";
import { NextLesson } from "@/components/dashboard/NextLesson";
import { Tools } from "@/components/dashboard/Tools";
import { ChildScreen } from "@/components/layout/ChildScreen";
import { INTERESTS } from "@/data/interests";
import { useChild } from "@/hooks/useChild";
import { useLanguage } from "@/i18n/useLanguage";
import { DEMO_CHILD_ID } from "@/services/demo";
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
    <ChildScreen
      title={t.dashboard.hello(isDemo ? t.demo.childName : child.name)}
      picture={INTERESTS.find((i) => i.id === interest)?.picture}
      notice={isDemo ? <DemoBanner view="child" /> : null}
    >
      <NextLesson progress={progress} interest={interest} started={started} />
      <Tools />
      <LessonPath progress={progress} interest={interest} />
      <Achievements childId={child.id} streak={getStreak(child.id)} />
    </ChildScreen>
  );
}

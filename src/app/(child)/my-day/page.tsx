"use client";

import { ChildScreen } from "@/components/layout/ChildScreen";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { DayPlan } from "@/components/day/DayPlan";
import { useChild } from "@/hooks/useChild";
import { useLanguage } from "@/i18n/useLanguage";

export default function MyDayPage() {
  const { t } = useLanguage();
  const child = useChild();
  if (!child) return <LoadingScreen />;

  return (
    <ChildScreen title={t.day.title} intro={t.day.intro} picture="cards/day.png">
      <DayPlan key={child.id} childId={child.id} />
    </ChildScreen>
  );
}

"use client";

import { ChildScreen } from "@/components/layout/ChildScreen";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { CalmCorner } from "@/components/calm/CalmCorner";
import { useChild } from "@/hooks/useChild";
import { useLanguage } from "@/i18n/useLanguage";

export default function CalmPage() {
  const { t } = useLanguage();
  const child = useChild();
  if (!child) return <LoadingScreen />;

  return (
    <ChildScreen title={t.calm.title} intro={t.calm.intro} picture="cards/breathe.png">
      <CalmCorner />
    </ChildScreen>
  );
}

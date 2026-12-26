"use client";

import { ChildScreen } from "@/components/layout/ChildScreen";
import { LoadingScreen } from "@/components/activity/LoadingScreen";
import { TalkBoard } from "@/components/talk/TalkBoard";
import { useChild } from "@/hooks/useChild";
import { useLanguage } from "@/i18n/useLanguage";

export default function TalkPage() {
  const { t } = useLanguage();
  const child = useChild();
  if (!child) return <LoadingScreen />;

  return (
    <ChildScreen title={t.talk.title} intro={t.talk.intro} picture="cards/talk.png">
      <TalkBoard key={child.id} childId={child.id} />
    </ChildScreen>
  );
}

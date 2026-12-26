// app/(child)/settings/page.tsx
// Responsibility: display, picture and activity settings, for the child or a
// parent. Works without a profile too, so the display can be set up first.

"use client";

import { Fragment } from "react";
import { ChildScreen } from "@/components/layout/ChildScreen";
import { AccessibilitySettings } from "@/components/settings/AccessibilitySettings";
import { InterestSettings } from "@/components/settings/InterestSettings";
import { LevelSettings } from "@/components/settings/LevelSettings";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { useLanguage } from "@/i18n/useLanguage";

export default function SettingsPage() {
  const { t } = useLanguage();
  const childId = useActiveChildId();

  return (
    <ChildScreen title={t.settings.page} intro={t.settings.pageIntro}>
      <AccessibilitySettings />
      {childId ? (
        <Fragment key={childId}>
          <InterestSettings childId={childId} />
          <LevelSettings childId={childId} />
        </Fragment>
      ) : null}
    </ChildScreen>
  );
}

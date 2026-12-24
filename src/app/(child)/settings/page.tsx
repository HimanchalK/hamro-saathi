// app/(child)/settings/page.tsx
// Responsibility: dedicated route for the child's accessibility and activity settings.
// Reachable from the dashboard via a settings link. Includes a back button
// so a child can always return to the previous screen.

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Fragment } from "react";
import { useRouter } from "next/navigation";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { ArrowLeft } from "lucide-react";
import { AccessibilitySettings } from "@/components/settings/AccessibilitySettings";
import { InterestSettings } from "@/components/settings/InterestSettings";
import { LevelSettings } from "@/components/settings/LevelSettings";
import { useActiveChildId } from "@/hooks/useActiveChildId";

export default function SettingsPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const childId = useActiveChildId();

  function handleBack() {
    // Prefer native history when available so we return exactly where
    // we came from (dashboard, but could be deep-linked from elsewhere).
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex h-12 items-center gap-2 rounded-2xl border border-border px-4 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
          {t.common.back}
        </button>
        <LanguageToggle />
      </div>

      <AccessibilitySettings />
      {childId ? (
        <Fragment key={childId}>
          <InterestSettings childId={childId} />
          <LevelSettings childId={childId} />
        </Fragment>
      ) : null}
    </main>
  );
}

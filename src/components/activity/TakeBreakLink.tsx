// components/activity/TakeBreakLink.tsx
// Responsibility: leave a lesson at any time. No warning or confirmation:
// stopping is fine, and the lesson resumes at the same question.

import Link from "next/link";
import { Pause } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";

export function TakeBreakLink() {
  const { t } = useLanguage();

  return (
    <Link
      href="/dashboard"
      className={buttonVariants({
        variant: "outline",
        className: "h-11 gap-2 px-4",
      })}
    >
      <Pause aria-hidden="true" />
      {t.activity.takeBreak}
    </Link>
  );
}

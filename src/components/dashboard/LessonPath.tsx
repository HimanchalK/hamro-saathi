// components/dashboard/LessonPath.tsx
// Responsibility: every lesson in the order it opens, and how many are done.
// Finished lessons can always be opened again.

import Link from "next/link";
import { CheckCircle2, Lock, Play } from "lucide-react";
import { LessonPicture } from "@/components/dashboard/LessonPicture";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/i18n/format";
import { useLanguage } from "@/i18n/useLanguage";
import type { InterestTag, ProgressLesson } from "@/types";

const STATUS = {
  completed: { icon: CheckCircle2, text: "playAgain" },
  current: { icon: Play, text: "startLesson" },
  locked: { icon: Lock, text: "locked" },
} as const;

interface LessonPathProps {
  progress: readonly ProgressLesson[];
  interest: InterestTag;
}

export function LessonPath({ progress, interest }: LessonPathProps) {
  const { language, t } = useLanguage();
  const done = progress.filter((p) => p.status === "completed").length;

  return (
    <section aria-labelledby="lessons" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="lessons" className="text-2xl font-semibold">
          {t.dashboard.lessons}
        </h2>
        <p className="text-base text-muted-foreground">
          {t.dashboard.completedOf(done, progress.length)}
        </p>
      </div>
      <ol className="grid gap-3 md:grid-cols-5">
        {progress.map(({ lesson_id, status, lessons }, index) => {
          const { icon: Icon, text } = STATUS[status];
          const locked = status === "locked";
          const content = (
            <>
              <LessonPicture activity={lessons.activity_type} interest={interest} />
              <span className="block min-w-0 md:px-1">
                <span className="block font-heading text-xl leading-snug font-semibold md:text-lg">
                  {formatNumber(index + 1, language)}. {lessons.title[language]}
                </span>
                <span
                  className={cn(
                    "mt-1 flex items-start gap-1.5 text-base leading-snug",
                    locked ? "text-muted-foreground" : "font-medium text-primary",
                  )}
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  {t.dashboard[text]}
                </span>
              </span>
            </>
          );
          const box =
            "grid h-full grid-cols-[8.5rem_1fr] items-center gap-3 rounded-2xl p-2.5 ring-1 ring-border md:grid-cols-1 md:content-start";
          return (
            <li key={lesson_id}>
              {locked ? (
                <div className={cn(box, "bg-muted")}>{content}</div>
              ) : (
                <Link
                  href={`/activity/${lesson_id}`}
                  className={cn(
                    box,
                    status === "current" && "ring-2 ring-learn",
                    "bg-card outline-none hover:ring-2 hover:ring-foreground/40 focus-visible:ring-3 focus-visible:ring-ring",
                  )}
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

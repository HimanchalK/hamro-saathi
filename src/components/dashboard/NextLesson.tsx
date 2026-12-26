// components/dashboard/NextLesson.tsx
// Responsibility: the one clear thing to do next. When every lesson is
// finished it says so and leaves the choice open.

import Link from "next/link";
import { Play } from "lucide-react";
import { LessonPicture } from "@/components/dashboard/LessonPicture";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import type { InterestTag, ProgressLesson } from "@/types";

interface NextLessonProps {
  progress: readonly ProgressLesson[];
  interest: InterestTag;
  // the child stopped part-way through this lesson earlier
  started: boolean;
}

export function NextLesson({ progress, interest, started }: NextLessonProps) {
  const { language, t } = useLanguage();
  const lesson = progress.find((p) => p.status === "current")?.lessons;

  if (!lesson) {
    return (
      <section className="rounded-3xl bg-card p-6 ring-1 ring-border sm:p-8">
        <h2 className="text-2xl font-semibold">{t.dashboard.allDone}</h2>
        <p className="text-lg text-muted-foreground">{t.dashboard.allDoneBody}</p>
      </section>
    );
  }

  return (
    <section className="grid items-center gap-6 rounded-3xl bg-learn-soft p-5 ring-1 ring-border sm:grid-cols-2 sm:p-8">
      <div className="space-y-4">
        <div>
          <p className="text-lg font-medium text-primary">{t.dashboard.next}</p>
          <h2 className="text-3xl leading-snug font-semibold sm:text-4xl sm:leading-snug">{lesson.title[language]}</h2>
          <p className="text-lg text-muted-foreground">{lesson.description[language]}</p>
        </div>
        <Link
          href={`/activity/${lesson.id}`}
          className={buttonVariants({ size: "lg", className: "w-full text-xl sm:w-auto sm:min-w-56" })}
        >
          <Play aria-hidden="true" />
          {started ? t.dashboard.resume : t.dashboard.startLesson}
        </Link>
      </div>
      <div className="order-first sm:order-none">
        <LessonPicture activity={lesson.activity_type} interest={interest} large />
      </div>
    </section>
  );
}

// components/parent/RecentLessons.tsx
// Responsibility: scrollable list of the most recent lessons for a child.
// Pure presentational; takes already-shaped data.

import { useLanguage } from "@/i18n/useLanguage";
import { CheckCircle, Play, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/i18n/format";
import { cn } from "@/lib/utils";
import type { RecentLesson } from "@/types/parent";

interface RecentLessonsProps {
  lessons: readonly RecentLesson[];
}

export function RecentLessons({ lessons }: RecentLessonsProps) {
  const { language, t } = useLanguage();
  return (
    <Card>
      <CardContent className="space-y-3 py-5">
        <h3 className="text-lg font-semibold">{t.parent.recent}</h3>

        {lessons.length === 0 ? (
          <p className="text-base text-muted-foreground">
            {t.parent.noLessons}
          </p>
        ) : (
          <ul className="divide-y divide-border">
            {lessons.map((l) => (
              <li
                key={`${l.lessonId}-${l.completedAt}`}
                className="flex items-center gap-3 py-3"
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "grid size-9 place-items-center rounded-xl",
                    l.status === "completed"
                      ? "bg-primary/10 text-primary"
                      : l.status === "current"
                        ? "bg-foreground/5 text-foreground"
                        : "bg-muted text-muted-foreground",
                  )}
                >
                  {l.status === "completed" ? (
                    <CheckCircle className="size-5" strokeWidth={1.5} />
                  ) : l.status === "current" ? (
                    <Play className="size-5" strokeWidth={1.5} />
                  ) : (
                    <Lock className="size-5" strokeWidth={1.5} />
                  )}
                </div>
                <div className="grid min-w-0 flex-1 gap-x-4 sm:grid-cols-[1fr_auto]">
                  <p className="text-base font-medium text-foreground">
                    {l.title[language]}
                  </p>
                  <p className="text-base text-muted-foreground">
                    {t.activities[l.activity_type]}
                    {typeof l.score === "number" && typeof l.total === "number"
                      ? ` · ${t.parent.firstTryOf(l.score, l.total)}`
                      : ""}
                  </p>
                  <p className="text-base text-muted-foreground tabular-nums sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-center">
                    {l.completedAt ? formatDate(l.completedAt, language) : "—"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

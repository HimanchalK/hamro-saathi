// components/parent/ChildOverview.tsx
// Responsibility: compact overview of a single child used by parent pages.
// Intentionally presentational — no auth, no data fetching.

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { INTERESTS } from "@/data/interests";
import type { Child } from "@/types";

interface ChildOverviewProps {
  child: Child;
  completedLessons: number;
  totalLessons: number;
  currentStreak?: number;
  className?: string;
}

export function ChildOverview({
  child,
  completedLessons,
  totalLessons,
  currentStreak = 0,
  className,
}: ChildOverviewProps) {
  const { t } = useLanguage();
  return (
    <Card className={className}>
      <CardContent className="space-y-3 py-5">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
          <img
            src={`/images/${INTERESTS.find((i) => i.id === child.interest_tag)?.picture}`}
            alt=""
            className="picture-surface size-16 rounded-2xl object-contain p-1.5"
          />
          <div className="min-w-0 space-y-0.5">
            <p className="text-base text-muted-foreground">
              {t.parent.child}
            </p>
            <p className="break-words font-heading text-2xl leading-snug font-semibold text-foreground">
              {child.name}
            </p>
          </div>
        </div>

        <dl className="grid gap-3 pt-2 sm:grid-cols-3">
          <Stat label={t.parent.interest} value={t.interests[child.interest_tag]} />
          {/* a streak that ended is not announced */}
          {currentStreak > 0 ? (
            <Stat label={t.parent.streak} value={t.parent.days(currentStreak)} />
          ) : null}
          <Stat
            label={t.parent.completed}
            value={t.activity.counted(completedLessons, totalLessons)}
          />
        </dl>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-muted p-3">
      <dt className="text-base text-muted-foreground">{label}</dt>
      <dd className="text-base font-medium text-foreground">{value}</dd>
    </div>
  );
}

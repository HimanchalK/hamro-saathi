// components/parent/ChildOverview.tsx
// Responsibility: compact overview of a single child used by parent pages.
// Intentionally presentational — no auth, no data fetching.

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import type { Child } from "@/types";

interface ChildOverviewProps {
  child: Child;
  completedLessons: number;
  totalLessons: number;
  currentStreak?: number;
  className?: string;
}

const EMOJI = { dinosaur: "🦕", vehicle: "🚗", animal: "🐾" } as const;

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
          <div
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full bg-primary/10 text-2xl"
          >
            {EMOJI[child.interest_tag]}
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-sm text-muted-foreground">
              {t.parent.child}
            </p>
            <p className="break-words text-lg font-heading font-medium text-foreground">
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
    <div className="rounded-xl bg-muted/40 p-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-base font-medium text-foreground">{value}</dd>
    </div>
  );
}

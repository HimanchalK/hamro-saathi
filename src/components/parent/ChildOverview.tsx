// components/parent/ChildOverview.tsx
// Responsibility: compact overview of a single child used by parent pages.
// Intentionally presentational — no auth, no data fetching.

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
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
    <Card className={cn("rounded-2xl bg-card", className)}>
      <CardContent className="p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="grid size-12 place-items-center rounded-full bg-primary/10 text-2xl"
          >
            {EMOJI[child.interest_tag]}
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {t.parent.child}
            </p>
            <p className="text-lg font-heading font-medium text-foreground">
              {child.name}
            </p>
          </div>
        </div>

        <dl className="grid gap-3 pt-2 sm:grid-cols-3">
          <Stat label={t.parent.interest} value={t.interests[child.interest_tag]} />
          <Stat label={t.parent.streak} value={t.parent.days(currentStreak)} />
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
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}

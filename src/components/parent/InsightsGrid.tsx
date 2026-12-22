// components/parent/InsightsGrid.tsx
// Responsibility: layout that renders Parent Insights (Phase 9) tiles.
// Takes the InsightSummary defined in types/parent and produces a
// consistent responsive grid.

import { useLanguage } from "@/i18n/useLanguage";
import { RecentLessons } from "./RecentLessons";
import { formatNumber } from "@/i18n/format";
import { InsightTile } from "./InsightTile";
import type { InsightSummary } from "@/types/parent";

interface InsightsGridProps {
  summary: InsightSummary;
  className?: string;
}

export function InsightsGrid({
  summary,
  className,
}: InsightsGridProps) {
  const { language, t } = useLanguage();
  return (
    <div className={"grid gap-4 sm:grid-cols-2 " + (className ?? "")}>
      <InsightTile
        label={t.parent.activeDays}
        value={t.activity.counted(summary.activeDays, 7)}
      />
      <InsightTile
        label={t.parent.accuracy}
        value={
          summary.averageAccuracy === null
            ? "—"
            : `${formatNumber(Math.round(summary.averageAccuracy * 100), language)}%`
        }
      />
      <InsightTile
        label={t.parent.time}
        value={t.parent.minutes(summary.timeLearningMinutes)}
      />
      <InsightTile
        label={t.parent.favourite}
        value={
          summary.favouriteActivity
            ? t.activities[summary.favouriteActivity]
            : "—"
        }
      />
      <RecentLessons lessons={summary.recentSessions} className="sm:col-span-2" />
    </div>
  );
}

// components/parent/InsightsGrid.tsx
// Responsibility: layout that renders Parent Insights (Phase 9) tiles.
// Takes the InsightSummary defined in types/parent and produces a
// consistent responsive grid.

import { RecentLessons } from "./RecentLessons";
import { InsightTile } from "./InsightTile";
import type { InsightSummary } from "@/types/parent";

interface InsightsGridProps {
  summary: InsightSummary;
  className?: string;
}

const ACTIVITY_LABEL: Record<string, string> = {
  matching: "Matching · म्याचिङ",
  counting: "Counting · गणना",
  sequencing: "Sequencing · अनुक्रम",
};

export function InsightsGrid({
  summary,
  className,
}: InsightsGridProps) {
  return (
    <div className={"grid gap-4 sm:grid-cols-2 " + (className ?? "")}>
      <InsightTile
        label="Active Days This Week · यो हप्ता सक्रिय दिन"
        value={`${summary.activeDays}/7`}
      />
      <InsightTile
        label="Average Accuracy · औसत शुद्धता"
        value={
          summary.averageAccuracy === null
            ? "—"
            : `${Math.round(summary.averageAccuracy * 100)}%`
        }
      />
      <InsightTile
        label="Time Learning · सिकेको समय"
        value={`${summary.timeLearningMinutes} min · मिनेट`}
      />
      <InsightTile
        label="Favourite Activity · मनपर्ने गतिविधि"
        value={
          summary.favouriteActivity
            ? ACTIVITY_LABEL[summary.favouriteActivity] ?? summary.favouriteActivity
            : "—"
        }
      />
      <RecentLessons lessons={summary.recentSessions} className="sm:col-span-2" />
    </div>
  );
}

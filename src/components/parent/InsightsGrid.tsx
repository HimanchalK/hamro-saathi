// components/parent/InsightsGrid.tsx
// Responsibility: figures over every finished lesson, as plain counts.

import { useLanguage } from "@/i18n/useLanguage";
import { InsightTile } from "./InsightTile";
import type { InsightSummary } from "@/types/parent";

export function InsightsGrid({ summary }: { summary: InsightSummary }) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <InsightTile
        label={t.parent.firstTry}
        value={
          summary.total === 0
            ? "—"
            : t.activity.counted(summary.firstTry, summary.total)
        }
      />
      <InsightTile
        label={t.parent.time}
        value={t.parent.minutes(summary.timeLearningMinutes)}
      />
      <InsightTile
        label={t.parent.mostPlayed}
        value={
          summary.mostPlayed ? t.activities[summary.mostPlayed] : "—"
        }
      />
    </div>
  );
}

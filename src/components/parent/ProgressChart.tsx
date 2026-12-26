// components/parent/ProgressChart.tsx
// Responsibility: the last 7 days, as totals and one bar per day (plain CSS, no
// charting library). Filled and outlined parts differ by shape, not only colour,
// and every bar also has its numbers written beside it.

import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/i18n/format";
import { useLanguage } from "@/i18n/useLanguage";
import { localDay } from "@/lib/date";
import type { WeeklyActivityPoint } from "@/types/parent";

// local midnight, not UTC
export function weekday(date: string): number {
  return new Date(`${date}T00:00`).getDay();
}

const FILLED = "bg-primary";
const OUTLINED = "border-2 border-primary";

export function ProgressChart({
  points,
  activeDays,
}: {
  points: readonly WeeklyActivityPoint[];
  activeDays: number;
}) {
  const { language, t } = useLanguage();
  const maxTotal = Math.max(1, ...points.map((p) => p.total));
  const matched = points.reduce((sum, p) => sum + p.correct, 0);
  const total = points.reduce((sum, p) => sum + p.total, 0);
  const today = localDay();

  return (
    <Card>
      <CardContent className="space-y-4 py-5">
        <div className="space-y-1">
          <p className="text-lg font-medium text-foreground">
            {total > 0 ? t.parent.firstTryOf(matched, total) : t.parent.noneFinished}
          </p>
          <p className="text-base text-muted-foreground">
            {t.parent.activeDays}: {t.activity.counted(activeDays, 7)}
          </p>
        </div>

        <ul className="space-y-3">
          {points.map((p) => (
            <li key={p.date} className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-base text-foreground">
                {p.date === today
                  ? t.parent.today
                  : t.parent.weekdays[weekday(p.date)]}
              </span>
              <span aria-hidden="true" className="flex h-3 flex-1">
                <span
                  className={FILLED}
                  style={{ width: `${(p.correct / maxTotal) * 100}%` }}
                />
                {p.total > p.correct ? (
                  <span
                    className={OUTLINED}
                    style={{
                      width: `${((p.total - p.correct) / maxTotal) * 100}%`,
                    }}
                  />
                ) : null}
              </span>
              <span
                aria-hidden="true"
                className="w-16 shrink-0 text-right text-base tabular-nums text-muted-foreground"
              >
                {/* a day off is not a score of nothing */}
                {p.total > 0
                  ? `${formatNumber(p.correct, language)}/${formatNumber(p.total, language)}`
                  : "–"}
              </span>
              <span className="sr-only">
                {p.total > 0
                  ? t.parent.firstTryOf(p.correct, p.total)
                  : t.parent.noneFinished}
              </span>
            </li>
          ))}
        </ul>

        <ul
          aria-hidden="true"
          className="flex flex-wrap gap-x-5 gap-y-1 text-base text-muted-foreground"
        >
          <li className="flex items-center gap-2">
            <span className={`size-3 ${FILLED}`} />
            {t.parent.firstTry}
          </li>
          <li className="flex items-center gap-2">
            <span className={`size-3 ${OUTLINED}`} />
            {t.parent.otherAnswers}
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}

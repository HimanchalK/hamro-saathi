// components/parent/ActivitySummary.tsx
// Responsibility: what happened in each activity, and, kept apart from it, what
// a parent could choose to try.

import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";
import type { ActivityType } from "@/types/activity";
import type { ActivityRow } from "@/types/parent";

export function ActivitySummary({
  rows,
  suggestions,
}: {
  rows: readonly ActivityRow[];
  suggestions: readonly ActivityType[];
}) {
  const { t } = useLanguage();
  return (
    <>
      <Card>
        <CardContent className="space-y-3 py-5">
          <h3 className="text-lg font-semibold">{t.parent.byActivity}</h3>
          <ul className="divide-y divide-border">
            {rows.map((row) => (
              <li
                key={row.activity}
                className="grid gap-x-4 py-3 sm:grid-cols-[1fr_2fr]"
              >
                <p className="text-base font-medium text-foreground">
                  {t.activities[row.activity]}
                </p>
                {row.lessons === 0 ? (
                  <p className="text-base text-muted-foreground">
                    {t.parent.notPlayed}
                  </p>
                ) : (
                  <div>
                    <p className="text-base text-foreground">
                      {t.parent.firstTryOf(row.firstTry, row.total)}
                    </p>
                    <p className="text-base text-muted-foreground">
                      {t.parent.finishedTimes(row.lessons)}
                    </p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {suggestions.length > 0 ? (
        <div className="space-y-2 rounded-2xl border-2 border-dashed border-border p-5">
          <h3 className="text-lg font-semibold">
            {t.parent.suggestions.title}
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-base text-foreground">
            {suggestions.map((activity) => (
              <li key={activity}>
                {t.parent.suggestions.again(t.activities[activity])}
              </li>
            ))}
          </ul>
          <p className="text-base text-muted-foreground">
            {t.parent.suggestions.note}
          </p>
        </div>
      ) : null}
    </>
  );
}

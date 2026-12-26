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
          <ul className="grid gap-3 sm:grid-cols-2">
            {rows.map((row) => (
              <li key={row.activity} className="rounded-xl bg-muted/40 p-3">
                <p className="text-base font-medium text-foreground">
                  {t.activities[row.activity]}
                </p>
                {row.lessons === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {t.parent.notPlayed}
                  </p>
                ) : (
                  <>
                    <p className="text-sm text-foreground">
                      {t.parent.firstTryOf(row.firstTry, row.total)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t.parent.finishedTimes(row.lessons)}
                    </p>
                  </>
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
          <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
            {suggestions.map((activity) => (
              <li key={activity}>
                {t.parent.suggestions.again(t.activities[activity])}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">
            {t.parent.suggestions.note}
          </p>
        </div>
      ) : null}
    </>
  );
}

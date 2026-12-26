// components/parent/PrintSummary.tsx
// Responsibility: the one page that is printed for a teacher or therapist.
// Hidden on screen. It reports what was done and makes no judgement. Black on
// white on paper whatever colours are chosen on screen.

import { formatDate, formatNumber } from "@/i18n/format";
import { useLanguage } from "@/i18n/useLanguage";
import type { ParentInsights } from "@/types/parent";
import { weekday } from "./ProgressChart";

const CELL = "border border-black px-2 py-1 text-left";

export function PrintSummary({
  name,
  completedLessons,
  totalLessons,
  insights,
}: {
  name: string;
  completedLessons: number;
  totalLessons: number;
  insights: ParentInsights;
}) {
  const { language, t } = useLanguage();
  const text = t.parent.print;
  const now = new Date().toISOString();

  return (
    <div className="hidden space-y-5 bg-white text-sm text-black print:block">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">
          {t.landing.name} · {text.title}
        </h1>
        <p className="text-base">
          {t.parent.child}: {name}
        </p>
        <p>
          {text.date}: {formatDate(now, language)}
        </p>
        <p>
          {t.parent.completed}:{" "}
          {t.activity.counted(completedLessons, totalLessons)}
        </p>
      </div>

      <table className="w-full border-collapse">
        <caption className="pb-1 text-left text-lg font-semibold">
          {t.parent.sections.week}
        </caption>
        <thead>
          <tr>
            <th className={CELL}>{text.day}</th>
            <th className={CELL}>{t.parent.firstTry}</th>
          </tr>
        </thead>
        <tbody>
          {insights.weekly.map((p) => (
            <tr key={p.date}>
              <th className={`${CELL} font-normal`}>
                {t.parent.weekdays[weekday(p.date)]},{" "}
                {formatDate(`${p.date}T00:00`, language)}
              </th>
              <td className={CELL}>
                {p.total === 0 ? "—" : t.activity.counted(p.correct, p.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className="w-full border-collapse">
        <caption className="pb-1 text-left text-lg font-semibold">
          {t.parent.byActivity}
        </caption>
        <thead>
          <tr>
            <th className={CELL}>{text.activity}</th>
            <th className={CELL}>{text.lessons}</th>
            <th className={CELL}>{t.parent.firstTry}</th>
          </tr>
        </thead>
        <tbody>
          {insights.activities.map((row) => (
            <tr key={row.activity}>
              <th className={`${CELL} font-normal`}>
                {t.activities[row.activity]}
              </th>
              <td className={CELL}>{formatNumber(row.lessons, language)}</td>
              <td className={CELL}>
                {row.total === 0
                  ? "—"
                  : t.activity.counted(row.firstTry, row.total)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>{text.note}</p>
    </div>
  );
}

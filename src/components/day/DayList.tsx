// components/day/DayList.tsx
// Responsibility: the whole plan in order. Ticking is optional and can be
// undone. This is also the part that is printed.

import { PlanPicture, planLabel } from "@/components/day/PlanPicture";
import { formatNumber } from "@/i18n/format";
import { useLanguage } from "@/i18n/useLanguage";
import type { PlanItem } from "@/services/plan";

interface DayListProps {
  items: readonly PlanItem[];
  onToggle: (id: string) => void;
}

export function DayList({ items, onToggle }: DayListProps) {
  const { language, t } = useLanguage();
  return (
    <section aria-labelledby="day-list" className="space-y-3">
      <h2 id="day-list" className="text-2xl font-semibold">
        {t.day.list}
      </h2>
      <ol className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={item.id} className="break-inside-avoid">
            <label className="flex min-h-20 cursor-pointer items-center gap-3 rounded-2xl bg-card px-4 py-2 ring-1 ring-border hover:bg-muted has-focus-visible:ring-3 has-focus-visible:ring-ring">
              <span
                aria-hidden="true"
                className="w-6 shrink-0 text-center text-lg font-semibold text-muted-foreground"
              >
                {formatNumber(index + 1, language)}
              </span>
              <PlanPicture item={item} className="size-16 shrink-0 object-contain p-1" />
              <span className="flex-1 text-lg font-medium wrap-anywhere">
                {planLabel(item, language)}
                {item.done ? (
                  <span className="block text-base font-normal text-muted-foreground">
                    {t.day.isDone}
                  </span>
                ) : null}
              </span>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => onToggle(item.id)}
                className="size-7 shrink-0 accent-primary"
              />
            </label>
          </li>
        ))}
      </ol>
    </section>
  );
}

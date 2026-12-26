// components/activity/PatternActivity.tsx
// Responsibility: a row of pictures with an empty last place; the child picks
// what comes next. A long row continues on a second line on narrow screens, so
// the pictures stay large enough to tell apart.

import { ChoiceActivity, type ChoiceProps } from "@/components/activity/ChoiceActivity";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

export function PatternActivity(props: ChoiceProps) {
  const { language, t } = useLanguage();
  const { sequence = [], labels } = props.item;
  const long = sequence.length + 1 > 5;

  return (
    <ChoiceActivity {...props}>
      <ol
        aria-label={t.activity.patternRow}
        className={cn(
          "grid w-full justify-center gap-2 rounded-3xl bg-learn-soft p-4 ring-1 ring-border",
          long
            ? "max-w-2xl grid-cols-[repeat(4,minmax(0,4.5rem))] sm:auto-cols-[minmax(0,4.5rem)] sm:grid-flow-col sm:grid-cols-none"
            : "max-w-lg auto-cols-[minmax(0,4.5rem)] grid-flow-col",
        )}
      >
        {sequence.map((image, i) => (
          <li key={i} className="aspect-square rounded-xl border-2 border-border bg-card p-1">
            <img
              src={`/images/${image}`}
              alt={labels[image][language]}
              className="h-full w-full object-contain"
            />
          </li>
        ))}
        <li className="flex aspect-square items-center justify-center rounded-xl border-4 border-dashed border-primary bg-card text-3xl font-bold text-foreground">
          <span aria-hidden="true">?</span>
          <span className="sr-only">{t.activity.patternBlank}</span>
        </li>
      </ol>
    </ChoiceActivity>
  );
}

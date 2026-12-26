// components/day/NowNext.tsx
// Responsibility: a first-then board: what is now, and what comes after it.

import { ArrowRight, Check } from "lucide-react";
import { PlanPicture, planLabel } from "@/components/day/PlanPicture";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { nowAndNext, type PlanItem } from "@/services/plan";

interface NowNextProps {
  items: readonly PlanItem[];
  onDone: (id: string) => void;
}

export function NowNext({ items, onDone }: NowNextProps) {
  const { language, t } = useLanguage();
  const { now, next } = nowAndNext(items);

  return (
    <section className="no-print" aria-live="polite">
      {now ? (
        <div className="grid items-stretch gap-3 sm:grid-cols-[3fr_auto_2fr]">
          <div className="flex flex-col items-center gap-3 rounded-3xl bg-day-soft p-6 text-center ring-2 ring-day">
            <h2
              id="day-now"
              tabIndex={-1}
              className="text-2xl font-semibold text-day outline-none"
            >
              {t.day.now}
            </h2>
            <PlanPicture item={now} className="picture-surface size-44 rounded-2xl object-contain p-2" />
            <p className="font-heading text-3xl font-semibold wrap-anywhere">
              {planLabel(now, language)}
            </p>
            <Button
              size="lg"
              onClick={(event) => {
                // The button stays here for the next item, so the second press
                // of a double press would tick something not done yet.
                if (event.detail <= 1) onDone(now.id);
              }}
            >
              <Check aria-hidden="true" />
              {t.day.done}
            </Button>
          </div>
          <ArrowRight
            aria-hidden="true"
            className="size-8 rotate-90 place-self-center text-muted-foreground sm:rotate-0"
          />
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-card p-6 text-center ring-1 ring-border">
            <h2 className="text-2xl font-semibold text-muted-foreground">{t.day.next}</h2>
            {next ? (
              <>
                <PlanPicture item={next} className="size-32 object-contain p-1" />
                <p className="font-heading text-2xl font-semibold wrap-anywhere">
                  {planLabel(next, language)}
                </p>
              </>
            ) : (
              <p className="text-lg">{t.day.nothingNext}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-card p-8 text-center ring-1 ring-border">
          <h2 id="day-now" tabIndex={-1} className="text-2xl font-semibold outline-none">
            {t.day.allDone}
          </h2>
        </div>
      )}
    </section>
  );
}

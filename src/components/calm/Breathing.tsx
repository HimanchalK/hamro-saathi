// components/calm/Breathing.tsx
// Responsibility: a circle that grows and shrinks when the child presses it.
// The child sets the pace: there is no timer, count or goal.

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";

export function Breathing() {
  const { t } = useLanguage();
  const [breath, setBreath] = useState<"in" | "out" | null>(null);

  return (
    <section
      aria-labelledby="calm-breathe"
      className="flex flex-col items-center gap-4 rounded-3xl bg-secondary/50 px-4 py-8 text-center"
    >
      <h2 id="calm-breathe" className="text-xl font-semibold">
        {t.calm.breathe}
      </h2>
      <button
        type="button"
        aria-describedby="calm-breathe-help"
        onClick={() => setBreath(breath === "in" ? "out" : "in")}
        className="grid size-64 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        <span
          aria-hidden="true"
          className={cn(
            "col-start-1 row-start-1 size-64 rounded-full bg-primary/15 ring-2 ring-primary/40 transition-transform duration-[3000ms] ease-in-out",
            breath === "in" ? "scale-100" : "scale-[0.62]",
          )}
        />
        <span
          role="status"
          className="z-10 col-start-1 row-start-1 max-w-36 font-heading text-2xl font-semibold text-foreground"
        >
          {breath === null ? t.calm.press : t.calm.breath[breath]}
        </span>
      </button>
      <p id="calm-breathe-help" className="max-w-md text-base text-muted-foreground">
        {t.calm.breatheHelp}
      </p>
    </section>
  );
}

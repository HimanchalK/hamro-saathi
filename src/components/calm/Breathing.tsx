// components/calm/Breathing.tsx
// Responsibility: a circle that grows and shrinks when the child presses it
// (with less motion it only changes shade, see .breath in globals.css).
// The child sets the pace: there is no timer, count or goal.

import { useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";

export function Breathing() {
  const { t } = useLanguage();
  const [breath, setBreath] = useState<"in" | "out" | null>(null);

  return (
    <section
      aria-labelledby="calm-breathe"
      className="flex flex-col items-center gap-4 rounded-3xl bg-calm-soft px-4 py-8 ring-1 ring-border text-center"
    >
      <h2 id="calm-breathe" className="text-2xl font-semibold">
        {t.calm.breathe}
      </h2>
      <button
        type="button"
        aria-describedby="calm-breathe-help"
        onClick={() => setBreath(breath === "in" ? "out" : "in")}
        className="grid aspect-square w-72 max-w-full place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        <span
          aria-hidden="true"
          data-breath={breath}
          className="breath col-start-1 row-start-1 size-full rounded-full bg-primary/15 ring-2 ring-primary/40 transition-all duration-[3000ms] ease-in-out"
        />
        <span
          className="z-10 col-start-1 row-start-1 max-w-40 font-heading text-2xl font-semibold text-foreground"
        >
          {breath === null ? t.calm.press : t.calm.breath[breath]}
        </span>
      </button>
      {/* outside the button, which would otherwise have no name of its own */}
      <p role="status" className="sr-only">
        {breath === null ? "" : t.calm.breath[breath]}
      </p>
      <p id="calm-breathe-help" className="max-w-xl text-lg text-muted-foreground">
        {t.calm.breatheHelp}
      </p>
    </section>
  );
}

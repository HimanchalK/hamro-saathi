// components/settings/LevelSettings.tsx
// Responsibility: let a child or parent pick the level of each activity, in
// either direction, at any time.

import { useState } from "react";
import { LESSONS } from "@/data/lessons";
import { useLanguage } from "@/i18n/useLanguage";
import { getLevel, setLevel } from "@/services/level";
import { LEVELS, type Level } from "@/types/activity";

export function LevelSettings({ childId }: { childId: string }) {
  const { t } = useLanguage();
  const [levels, setLevels] = useState<Record<string, Level>>(() =>
    Object.fromEntries(LESSONS.map((l) => [l.id, getLevel(childId, l.id)])),
  );

  function choose(lessonId: string, level: Level) {
    setLevel(childId, lessonId, level);
    setLevels((current) => ({ ...current, [lessonId]: level }));
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">
          {t.levels.title}
        </h2>
        <p className="text-base text-muted-foreground">{t.levels.intro}</p>
      </div>

      {LESSONS.map(({ id, activity_type: activity }) => (
        <fieldset
          key={id}
          className="rounded-2xl bg-card px-5 pb-3 ring-1 ring-border"
        >
          <legend className="float-left w-full pt-4 pb-1 font-heading text-xl font-semibold text-foreground">
            {t.activities[activity]}
          </legend>
          <div className="clear-both grid gap-x-4 sm:grid-cols-3">
            {LEVELS.map((level) => (
              <label
                key={level}
                className="flex min-h-12 items-center gap-3 py-2"
              >
                <input
                  type="radio"
                  name={`level-${id}`}
                  checked={levels[id] === level}
                  onChange={() => choose(id, level)}
                  className="size-6 shrink-0 accent-primary"
                />
                <span>
                  <span className="block text-base font-medium text-foreground">
                    {t.levels.names[level]}
                  </span>
                  <span className="block text-base text-muted-foreground">
                    {t.levels.about[activity][level]}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </section>
  );
}

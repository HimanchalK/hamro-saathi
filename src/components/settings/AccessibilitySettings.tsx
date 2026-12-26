// components/settings/AccessibilitySettings.tsx
// Responsibility: settings panel for the accessibility toggles.

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { useAccessibility } from "@/hooks/useAccessibility";
import { SettingsToggle } from "./SettingsToggle";

const OPTIONS = [
  "largeText",
  "reduceMotion",
  "muteSounds",
  "highContrast",
  "colorblindMode",
  "calmMode",
  "darkMode",
  "dyslexiaFont",
] as const;

export function AccessibilitySettings() {
  const { t } = useLanguage();
  const { settings, update, reset } = useAccessibility();

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold text-foreground">
          {t.settings.title}
        </h2>
        <p className="text-base text-muted-foreground">{t.settings.intro}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {OPTIONS.map((key) => (
          <SettingsToggle
            key={key}
            label={t.settings.options[key].label}
            description={t.settings.options[key].body}
            checked={settings[key]}
            onChange={(next) => update({ [key]: next })}
          />
        ))}
      </div>

      <Button variant="outline" onClick={reset}>
        <RotateCcw aria-hidden="true" />
        {t.settings.reset}
      </Button>
    </section>
  );
}

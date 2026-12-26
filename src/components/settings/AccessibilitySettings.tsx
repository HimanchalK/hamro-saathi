// components/settings/AccessibilitySettings.tsx
// Responsibility: settings panel for the accessibility toggles.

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
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">
          {t.settings.title}
        </h1>
        <p className="text-sm text-muted-foreground">{t.settings.intro}</p>
      </div>

      <div className="grid gap-3">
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

      <button
        type="button"
        onClick={reset}
        className="h-12 rounded-2xl border border-border px-5 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      >
        {t.settings.reset}
      </button>
    </div>
  );
}

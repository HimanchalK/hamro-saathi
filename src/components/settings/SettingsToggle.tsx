// components/settings/SettingsToggle.tsx
// Responsibility: accessible, large tap-target toggle row used by the
// accessibility settings panel. Uses a native checkbox for semantics.

import { cn } from "@/lib/utils";

interface SettingsToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  className?: string;
}

export function SettingsToggle({
  label,
  description,
  checked,
  onChange,
  className,
}: SettingsToggleProps) {
  return (
    <label
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl bg-card px-5 py-4 ring-1 ring-border",
        "transition-all hover:bg-muted/40 focus-within:bg-muted/40",
        className,
      )}
    >
      <span className="space-y-0.5">
        <span className="block text-base font-medium text-foreground">
          {label}
        </span>
        {description ? (
          <span className="block text-base text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-7 shrink-0 accent-primary"
      />
    </label>
  );
}

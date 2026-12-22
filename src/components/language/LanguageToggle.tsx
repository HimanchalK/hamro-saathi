// components/language/LanguageToggle.tsx
// Responsibility: one button that switches to the other language. It is
// labelled in the language it switches to, so its readers can recognise it.

"use client";

import { Languages } from "lucide-react";
import { setLanguage } from "@/i18n/language";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { language } = useLanguage();
  const other = language === "ne" ? "en" : "ne";

  return (
    <button
      type="button"
      lang={other}
      onClick={() => setLanguage(other)}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-2xl border border-border bg-card px-4 text-sm font-medium text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        className,
      )}
    >
      <Languages className="size-4" strokeWidth={1.5} aria-hidden="true" />
      {other === "en" ? "English" : "नेपाली"}
    </button>
  );
}

// components/language/LanguageReady.tsx
// Responsibility: reveals the page once React has rendered the visitor's
// language (see LANGUAGE_SCRIPT).

"use client";

import { useEffect } from "react";
import { getLanguage } from "@/i18n/language";
import { useLanguage } from "@/i18n/useLanguage";

export function LanguageReady() {
  const { language } = useLanguage();

  useEffect(() => {
    if (language === getLanguage()) {
      document.documentElement.removeAttribute("data-language-pending");
    }
  }, [language]);

  return null;
}

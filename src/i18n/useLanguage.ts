// i18n/useLanguage.ts
// Responsibility: gives components the current language and its messages.

import { useSyncExternalStore } from "react";
import {
  DEFAULT_LANGUAGE,
  getLanguage,
  subscribeToLanguage,
  type Language,
} from "./language";
import { messages, type Messages } from "./messages";

export function useLanguage(): { language: Language; t: Messages } {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguage,
    () => DEFAULT_LANGUAGE,
  );
  return { language, t: messages[language] };
}

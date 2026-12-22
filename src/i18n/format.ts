// i18n/format.ts
// Responsibility: numbers and dates per language. Written by hand because some
// browsers ship without Nepali locale data and silently fall back to English.

import type { Language } from "./language";

const DIGITS_NE = "०१२३४५६७८९";
const MONTHS: Record<Language, readonly string[]> = {
  ne: ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

export function toNepaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => DIGITS_NE[Number(d)]);
}

export function formatNumber(value: number | string, language: Language): string {
  return language === "ne" ? toNepaliDigits(value) : String(value);
}

export function formatDate(iso: string, language: Language): string {
  const d = new Date(iso);
  return formatNumber(
    `${d.getDate()} ${MONTHS[language][d.getMonth()]} ${d.getFullYear()}`,
    language,
  );
}

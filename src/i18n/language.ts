// i18n/language.ts
// Responsibility: which language the interface is shown in. <html lang> is the
// single source of truth: an inline script in the root layout sets it before
// first paint (from ?lang=, then the saved choice), and components follow it.

export type Language = "ne" | "en";

// Text that belongs to a piece of content rather than to the interface.
export type Localized = Readonly<Record<Language, string>>;

export const DEFAULT_LANGUAGE: Language = "ne";

const STORAGE_KEY = "hamro:language";
const listeners = new Set<() => void>();

export function getLanguage(): Language {
  return document.documentElement.lang === "en" ? "en" : "ne";
}

export function setLanguage(language: Language): void {
  document.documentElement.lang = language;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // storage is blocked: the choice still applies until the page reloads
  }
  listeners.forEach((notify) => notify());
}

export function subscribeToLanguage(notify: () => void): () => void {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

// Pages are prerendered in Nepali. For English visitors this hides the body
// until React has swapped the text (see LanguageReady), so they never see the
// wrong language flash past. The timeout is a safety net if React never loads.
export const LANGUAGE_SCRIPT = `(function(){
  var h=document.documentElement,l=new URLSearchParams(location.search).get("lang"),ok=l==="ne"||l==="en";
  try{if(ok)localStorage.setItem("${STORAGE_KEY}",l);else l=localStorage.getItem("${STORAGE_KEY}")}catch(e){}
  if(l==="en"){h.lang="en";h.setAttribute("data-language-pending","");/* guidelines-allow: safety net that only reveals the page */setTimeout(function(){h.removeAttribute("data-language-pending")},3000)}
})()`;

// hooks/useSpeech.ts
// Responsibility: read the app's own text aloud, when the device has a voice
// for the language. Some browsers send text to a server to be spoken, so only
// voices marked as on the device are used, and callers must never pass a name
// or anything a family typed.

import { useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import type { Language } from "@/i18n/language";

function subscribe(onChange: () => void): () => void {
  if (!("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener?.("voiceschanged", onChange);
  // the settings page changes this attribute when sounds are muted
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-mute-sounds"],
  });
  return () => {
    window.speechSynthesis.removeEventListener?.("voiceschanged", onChange);
    observer.disconnect();
  };
}

function findVoice(language: Language) {
  if (!("speechSynthesis" in window)) return undefined;
  return window.speechSynthesis
    .getVoices()
    .find((v) => v.localService && v.lang.toLowerCase().startsWith(language));
}

const isMuted = () =>
  document.documentElement.getAttribute("data-mute-sounds") === "on";

// Returns null when the device has no voice for this language, or when sounds
// are off, so a button that would do nothing is never shown.
export function useSpeech(): ((text: string) => void) | null {
  const { language } = useLanguage();
  const available = useSyncExternalStore(
    subscribe,
    () => !isMuted() && findVoice(language) !== undefined,
    () => false,
  );
  if (!available) return null;

  return (text) => {
    const voice = findVoice(language);
    if (!voice) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    utterance.volume = 0.8;
    window.speechSynthesis.cancel(); // pressing again starts again
    window.speechSynthesis.speak(utterance);
  };
}

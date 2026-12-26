// services/accessibility.ts
// Responsibility: persists accessibility preferences in localStorage and
// applies them to <html> as data attributes / classes so global CSS can
// react. The service is backend-agnostic and runs only in the browser.

import { readJSON, writeJSON } from "@/lib/storage";
import type { AccessibilitySettings } from "@/types";

const STORAGE_KEY = "hamro:accessibility";

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  calmMode: false,
  dyslexiaFont: false,
  colorblindMode: false,
  largeText: false,
  reduceMotion: false,
  muteSounds: false,
  highContrast: false,
  darkMode: false,
};

function read(): AccessibilitySettings {
  return {
    ...DEFAULT_ACCESSIBILITY,
    ...readJSON<Partial<AccessibilitySettings>>(STORAGE_KEY, {}),
  };
}

function write(settings: AccessibilitySettings): void {
  writeJSON(STORAGE_KEY, settings);
}

const DATA_ATTRS = [
  "data-calm-mode",
  "data-dyslexia-font",
  "data-colorblind-mode",
  "data-large-text",
  "data-reduce-motion",
  "data-mute-sounds",
  "data-high-contrast",
  "data-dark-mode",
] as const;

const KEYS = [
  "calmMode",
  "dyslexiaFont",
  "colorblindMode",
  "largeText",
  "reduceMotion",
  "muteSounds",
  "highContrast",
  "darkMode",
] as const;

export function applySettings(settings: AccessibilitySettings): void {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  for (let i = 0; i < KEYS.length; i += 1) {
    const value = settings[KEYS[i]];
    html.setAttribute(DATA_ATTRS[i], value ? "on" : "off");
  }
}

export function getAccessibility(): AccessibilitySettings {
  return read();
}

export function setAccessibility(
  settings: AccessibilitySettings,
): AccessibilitySettings {
  write(settings);
  applySettings(settings);
  return settings;
}

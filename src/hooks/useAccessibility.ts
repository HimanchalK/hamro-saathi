// hooks/useAccessibility.ts
// Responsibility: small hook exposing the current accessibility settings,
// toggling individual flags, and persisting+applying changes.

import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_ACCESSIBILITY,
  getAccessibility,
  setAccessibility,
} from "@/services/accessibility";
import type { AccessibilitySettings } from "@/types";

interface UseAccessibilityResult {
  settings: AccessibilitySettings;
  update: (next: Partial<AccessibilitySettings>) => void;
  reset: () => void;
}

export function useAccessibility(): UseAccessibilityResult {
  // Start from the defaults so hydration matches the prerendered page, then
  // load what is saved. Only a real change is ever written back.
  const [settings, setSettings] = useState(DEFAULT_ACCESSIBILITY);

  useEffect(() => {
    Promise.resolve().then(() => setSettings(getAccessibility()));
  }, []);

  const update = useCallback((next: Partial<AccessibilitySettings>) => {
    setSettings(setAccessibility({ ...getAccessibility(), ...next }));
  }, []);

  const reset = useCallback(() => {
    setSettings(setAccessibility(DEFAULT_ACCESSIBILITY));
  }, []);

  return { settings, update, reset };
}

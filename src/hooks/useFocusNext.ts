// hooks/useFocusNext.ts
// Responsibility: move the focus when the button that had it goes away, so
// keyboard and screen reader users keep their place. Give it an element id
// together with the state change; the focus moves once the screen is redrawn.

import { useEffect, useRef } from "react";

export function useFocusNext(): (id: string) => void {
  const next = useRef<string | null>(null);

  useEffect(() => {
    if (!next.current) return;
    document.getElementById(next.current)?.focus();
    next.current = null;
  });

  return (id) => {
    next.current = id;
  };
}

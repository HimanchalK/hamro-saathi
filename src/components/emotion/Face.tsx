// components/emotion/Face.tsx
// Responsibility: three simple faces drawn the same way, so they look the same
// on every device (emoji do not) and differ only in the mouth.

import type { Emotion } from "@/types/emotion";

const MOUTH: Record<Emotion, string> = {
  happy: "M20 38 Q32 52 44 38",
  neutral: "M21 42 H43",
  sad: "M20 46 Q32 33 44 46",
};

export function Face({ emotion, className }: { emotion: Emotion; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <circle cx="32" cy="32" r="28" className="fill-accent" />
      <circle cx="23" cy="26" r="2.5" fill="currentColor" />
      <circle cx="41" cy="26" r="2.5" fill="currentColor" />
      <path d={MOUTH[emotion]} />
    </svg>
  );
}

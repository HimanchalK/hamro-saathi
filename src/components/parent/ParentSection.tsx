// components/parent/ParentSection.tsx
// Responsibility: one headed part of the parent page.

import type { ReactNode } from "react";

export function ParentSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="space-y-4">
      <h2
        id={id}
        tabIndex={-1}
        className="scroll-mt-6 text-3xl font-semibold text-foreground outline-none"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

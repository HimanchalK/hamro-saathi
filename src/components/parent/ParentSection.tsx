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
        className="border-b border-border pb-2 text-2xl font-semibold text-foreground"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

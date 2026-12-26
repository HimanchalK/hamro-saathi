// components/layout/ChildScreen.tsx
// Responsibility: the same frame for every screen beside the lessons: the way
// back is always top left, the language always top right, then the title.

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { buttonVariants } from "@/components/ui/button";
import { focusOnOpen } from "@/lib/focusOnOpen";
import { useLanguage } from "@/i18n/useLanguage";

interface ChildScreenProps {
  title: string;
  intro: string;
  children: ReactNode;
}

export function ChildScreen({ title, intro, children }: ChildScreenProps) {
  const { t } = useLanguage();
  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-4 py-6 sm:py-10">
      <div className="no-print flex items-center justify-between gap-3">
        <Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft aria-hidden="true" />
          {t.common.back}
        </Link>
        <LanguageToggle />
      </div>
      <div className="space-y-1">
        <h1 ref={focusOnOpen} tabIndex={-1} className="text-3xl font-semibold text-foreground outline-none">
          {title}
        </h1>
        <p className="no-print text-lg text-muted-foreground">{intro}</p>
      </div>
      {children}
    </main>
  );
}

// components/layout/ChildScreen.tsx
// Responsibility: the same frame for every child screen except a lesson: the
// menu, then settings and language always top right, then where the child is.

"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";
import { ChildMenu } from "@/components/layout/ChildMenu";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import { buttonVariants } from "@/components/ui/button";
import { useActiveChildId } from "@/hooks/useActiveChildId";
import { focusOnOpen } from "@/lib/focusOnOpen";
import { useLanguage } from "@/i18n/useLanguage";

interface ChildScreenProps {
  title: string;
  intro?: string;
  picture?: string; // the same one that leads to this screen
  notice?: ReactNode;
  children: ReactNode;
}

export function ChildScreen({
  title,
  intro,
  picture,
  notice,
  children,
}: ChildScreenProps) {
  const { t } = useLanguage();
  const childId = useActiveChildId();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-4 pb-32 sm:px-6 lg:pt-6 lg:pb-16 print:p-0">
      <header className="no-print">
        {notice}
        <div className="flex items-center justify-between gap-3">
          {childId === null ? (
            // the places in the menu need a profile
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              <ArrowLeft aria-hidden="true" />
              {t.common.back}
            </Link>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
              <img
                src="/icons/icon-192.png"
                alt=""
                className="size-11 rounded-xl max-[359px]:hidden lg:hidden"
              />
              <ChildMenu />
            </>
          )}
          <div className="flex flex-wrap gap-2">
            {childId === null ? null : (
              <Link
                href="/settings"
                className={buttonVariants({ variant: "outline" })}
              >
                <Settings aria-hidden="true" />
                {t.dashboard.settings}
              </Link>
            )}
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="space-y-8 pt-6 sm:space-y-10 sm:pt-8">
        <div className="flex items-center gap-4">
          {picture ? (
            // eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is
            <img
              src={`/images/${picture}`}
              alt=""
              className="no-print size-16 shrink-0 object-contain p-1 sm:size-20"
            />
          ) : null}
          <div className="min-w-0">
            <h1
              ref={focusOnOpen}
              tabIndex={-1}
              className="text-3xl leading-snug font-semibold text-foreground wrap-anywhere outline-none sm:text-4xl sm:leading-snug"
            >
              {title}
            </h1>
            {intro ? (
              <p className="no-print text-lg text-muted-foreground">{intro}</p>
            ) : null}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}

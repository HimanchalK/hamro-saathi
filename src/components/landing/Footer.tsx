// components/landing/Footer.tsx
// Responsibility: credit the developer, and the pictograms as their licence
// requires.

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { DEVELOPER } from "@/lib/site";

const LINK = "underline underline-offset-4 hover:text-foreground";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="space-y-3 border-t border-border px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-center text-base text-muted-foreground">
        {t.landing.developedBy}{" "}
        <a
          href={DEVELOPER.url}
          rel="author"
          lang="en"
          className={`${LINK} font-medium text-foreground`}
        >
          {DEVELOPER.name}
        </a>
      </p>
      <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
        {t.landing.pictogramCredit}{" "}
        <a href="https://arasaac.org" lang="en" className={LINK}>
          ARASAAC
        </a>
        {" · "}
        <a
          href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
          lang="en"
          className={LINK}
        >
          CC BY-NC-SA
        </a>
      </p>
    </footer>
  );
}

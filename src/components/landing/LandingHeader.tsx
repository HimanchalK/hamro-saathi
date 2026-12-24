"use client";

import { useLanguage } from "@/i18n/useLanguage";
import Link from "next/link";
import { LanguageToggle } from "@/components/language/LanguageToggle";
import Image from "next/image";

export function LandingHeader() {
  const { t } = useLanguage();
  return (
    <header className="w-full px-4 sm:px-6 lg:px-8 py-4">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label={t.common.home}
        >
          <Image
            src="/icons/icon-192.png"
            alt=""
            width={44}
            height={44}
            className="rounded-xl"
          />
          <span className="font-semibold text-foreground">{t.landing.name}</span>
        </Link>
        <LanguageToggle />
      </div>
    </header>
  );
}

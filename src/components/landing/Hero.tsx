// components/landing/Hero.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { DemoButton } from "@/components/landing/DemoButton";
import { StartLink } from "@/components/landing/StartLink";
import { INTERESTS } from "@/data/interests";
import { Users } from "lucide-react";

export function Hero() {
  const { language, t } = useLanguage();
  return (
    <section
      className="px-4 pt-6 pb-16 sm:px-6 sm:pb-24 lg:px-8 lg:pt-10"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 max-w-xl">
          <div className="flex flex-col gap-3">
            <p
              lang={language === "ne" ? "en" : "ne"}
              className="text-lg font-medium text-primary"
            >
              {t.landing.otherName}
            </p>
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight"
            >
              {t.landing.name}
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-primary mt-1">
              {t.landing.tagline}
            </p>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
            {t.landing.intro}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-4">
            <StartLink />
            <DemoButton />
            <Link
              href="/parent"
              prefetch
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className: "gap-2 sm:hidden", // in the header on wider screens,
              })}
            >
              <Users className="h-5 w-5" />
              {t.landing.forParents}
            </Link>
          </div>

          <p className="text-base text-muted-foreground mt-2">
            {t.landing.note}
          </p>
        </div>

        <div>
          <Image
            src="/hero.svg"
            alt={t.landing.heroPicture}
            width={1200}
            height={960}
            priority
            unoptimized // already a small vector file
            className="h-auto w-full rounded-3xl"
          />
          <ul className="mt-3 grid grid-cols-3 gap-3 sm:mt-4 sm:gap-4">
            {INTERESTS.map(({ id, picture }) => (
              <li
                key={id}
                className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card p-3 text-center text-sm font-medium text-card-foreground"
              >
                <Image
                  src={`/images/${picture}`}
                  alt=""
                  width={80}
                  height={80}
                  className="picture-surface size-16 rounded-xl object-contain p-1"
                />
                {t.interests[id]}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

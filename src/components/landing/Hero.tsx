// components/landing/Hero.tsx
"use client";

import { useLanguage } from "@/i18n/useLanguage";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { DemoButton } from "@/components/landing/DemoButton";
import { Sparkles, Users } from "lucide-react";

export function Hero() {
  const { language, t } = useLanguage();
  return (
    <section
      className="relative min-h-[90vh] flex items-center px-4 sm:px-6 lg:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div className="flex flex-col gap-6 max-w-xl">
          <div className="flex flex-col gap-3">
            <Image
              src="/logo.jpeg"
              alt=""
              width={56}
              height={56}
              priority
              className="mb-1 rounded-xl"
            />
            <p
              lang={language === "ne" ? "en" : "ne"}
              className="text-sm font-medium text-primary"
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

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
            {t.landing.intro}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link
              href="/onboarding"
              prefetch
              className={buttonVariants({ size: "lg", className: "gap-2" })}
            >
              <Sparkles className="h-5 w-5" />
              {t.landing.startLearning}
            </Link>
            <DemoButton />
            <Link
              href="/parent"
              prefetch
              className={buttonVariants({
                variant: "secondary",
                size: "lg",
                className: "gap-2",
              })}
            >
              <Users className="h-5 w-5" />
              {t.landing.forParents}
            </Link>
          </div>

          <p className="text-xs text-muted-foreground mt-2">
            {t.landing.note}
          </p>
        </div>

        {/* Illustration slot — real logo, large */}
        <div
          className="hidden lg:flex items-center justify-center"
          aria-hidden="true"
        >
          <Image
            src="/logo.jpeg"
            alt=""
            width={320}
            height={320}
            className="w-full max-w-md h-auto rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}

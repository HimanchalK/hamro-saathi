// components/landing/About.tsx
// Responsibility: who made the app and why, for visitors who are not looking
// for a lesson.

"use client";

import { Code } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { BUILT_WITH, DEVELOPER, SOURCE_URL, TEAM } from "@/lib/site";

export function About() {
  const { t } = useLanguage();
  const { about } = t.landing;

  const facts = [
    {
      label: about.award,
      value: (
        <>
          {about.awardValue}
          <span className="block text-sm font-normal text-muted-foreground">
            {about.awardPlace}
          </span>
        </>
      ),
    },
    {
      label: about.developer,
      value: (
        <a
          href={DEVELOPER.url}
          rel="author"
          lang="en"
          className="text-primary underline underline-offset-4"
        >
          {DEVELOPER.name}
        </a>
      ),
    },
    { label: about.team, value: <span lang="en">{TEAM.join(", ")}</span> },
    { label: about.builtWith, value: <span lang="en">{BUILT_WITH}</span> },
    { label: about.privacy, value: about.privacyValue },
  ];

  return (
    <section
      className="px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h2
            id="about-heading"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {t.landing.aboutTitle}
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.landing.aboutBody}
          </p>
          <a
            href={SOURCE_URL}
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className: "gap-2",
            })}
          >
            <Code className="h-5 w-5" aria-hidden="true" />
            {t.landing.sourceCode}
          </a>
        </div>

        <dl className="divide-y divide-border border-y border-border">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-4">
              <dt className="text-base text-muted-foreground">{label}</dt>
              <dd className="font-medium leading-relaxed text-foreground sm:col-span-2">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

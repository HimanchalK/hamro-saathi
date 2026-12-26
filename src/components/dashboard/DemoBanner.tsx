// components/dashboard/DemoBanner.tsx
// Responsibility: tells visitors they are looking at a sample child, links the
// child and parent views, and lets them leave the demo.

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { exitDemo } from "@/services/demo";

const LINK = "inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4";

export function DemoBanner({ view }: { view: "child" | "parent" }) {
  const { t } = useLanguage();
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl bg-learn-soft px-4 py-1 mb-4 text-base ring-1 ring-primary/20">
      <p className="text-foreground">
        {t.demo.notice}
      </p>
      <div className="flex gap-5">
        {view === "child" ? (
          <Link href="/parent" className={LINK}>
            {t.demo.parentView}
          </Link>
        ) : (
          <Link href="/dashboard" className={LINK}>
            {t.demo.childView}
          </Link>
        )}
        <button
          type="button"
          className={LINK}
          onClick={() => {
            exitDemo();
            router.push("/");
          }}
        >
          {t.demo.exit}
        </button>
      </div>
    </div>
  );
}

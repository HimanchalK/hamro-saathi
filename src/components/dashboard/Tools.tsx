// components/dashboard/Tools.tsx
// Responsibility: the supports that are there at any time, whatever the
// lessons. They never lock and nothing in them is counted.

import Link from "next/link";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

const TOOLS = [
  { id: "talk", href: "/talk", image: "talk", tone: "bg-talk-soft" },
  { id: "day", href: "/my-day", image: "day", tone: "bg-day-soft" },
  { id: "calm", href: "/calm", image: "breathe", tone: "bg-calm-soft" },
] as const;

export function Tools() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="tools" className="space-y-4">
      <h2 id="tools" className="text-2xl font-semibold">
        {t.dashboard.tools}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {TOOLS.map(({ id, href, image, tone }) => (
          <li key={id}>
            <Link
              href={href}
              className={cn(
                "flex h-full items-center gap-4 rounded-2xl p-4 ring-1 ring-border outline-none hover:ring-2 hover:ring-foreground/40 focus-visible:ring-3 focus-visible:ring-ring sm:flex-col sm:items-start lg:flex-row lg:items-center",
                tone,
              )}
            >
              <span className="picture-surface shrink-0 rounded-xl p-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
                <img src={`/images/cards/${image}.png`} alt="" className="size-16 object-contain" />
              </span>
              <span>
                <span className="block font-heading text-xl font-semibold">{t[id].title}</span>
                <span className="block text-base text-muted-foreground">{t[id].short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// components/dashboard/Tools.tsx
// Responsibility: the supports that are there at any time, whatever the
// lessons. They never lock and nothing in them is counted.

import Link from "next/link";
import { useLanguage } from "@/i18n/useLanguage";

const TOOLS = [
  { id: "talk", href: "/talk", image: "help" },
  { id: "day", href: "/my-day", image: "school" },
  { id: "calm", href: "/calm", image: "breathe" },
] as const;

export function Tools() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="tools" className="space-y-4">
      <h2 id="tools" className="text-2xl font-semibold">
        {t.dashboard.tools}
      </h2>
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {TOOLS.map(({ id, href, image }) => (
          <li key={id}>
            <Link
              href={href}
              className="flex h-full items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-border outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
              <img src={`/images/cards/${image}.png`} alt="" className="size-16 shrink-0 object-contain p-1" />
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

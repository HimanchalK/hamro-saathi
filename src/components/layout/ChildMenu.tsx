// components/layout/ChildMenu.tsx
// Responsibility: the same four places in the same order on every child screen,
// at the bottom of small screens and at the top of large ones. A lesson does
// not show it, so there is only one thing to look at.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarDays, MessageCircle, Wind } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

const PLACES = [
  {
    id: "learn",
    href: "/dashboard",
    icon: BookOpen,
    active: "bg-learn-soft text-learn",
  },
  {
    id: "talk",
    href: "/talk",
    icon: MessageCircle,
    active: "bg-talk-soft text-talk",
  },
  {
    id: "day",
    href: "/my-day",
    icon: CalendarDays,
    active: "bg-day-soft text-day",
  },
  { id: "calm", href: "/calm", icon: Wind, active: "bg-calm-soft text-calm" },
] as const;

export function ChildMenu() {
  const { t } = useLanguage();
  const path = usePathname();

  return (
    <nav
      aria-label={t.nav.menu}
      className="child-menu no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-2 py-1.5 lg:static lg:border-0 lg:bg-transparent lg:p-0"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-4 gap-1 lg:flex lg:max-w-none lg:gap-1">
        {PLACES.map(({ id, href, icon: Icon, active }) => {
          const here = path === href;
          return (
            <li key={id}>
              <Link
                href={href}
                aria-current={here ? "page" : undefined}
                className={cn(
                  "flex h-full min-h-14 flex-col items-center justify-start gap-0.5 rounded-xl border-2 border-transparent px-1 py-1 text-center text-sm leading-tight font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring lg:min-h-11 lg:flex-row lg:items-center lg:justify-center lg:gap-2 lg:px-3 lg:text-base lg:whitespace-nowrap",
                  here && cn(active, "border-current font-semibold"),
                )}
              >
                <Icon className="size-6 shrink-0" aria-hidden="true" />
                {id === "learn" ? t.nav.learn : t[id].title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

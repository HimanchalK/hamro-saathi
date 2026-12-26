// components/landing/StartLink.tsx
// Responsibility: the main way in. A family that already has a profile goes
// back to it, instead of being asked to make another one.

"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { exitDemo, DEMO_CHILD_ID, getOwnChildId } from "@/services/demo";
import { getActiveChildId } from "@/services/session";

const never = () => () => {};

export function StartLink() {
  const { t } = useLanguage();
  const returning = useSyncExternalStore(
    never,
    () => getOwnChildId() !== null,
    () => false,
  );

  return (
    <Link
      href={returning ? "/dashboard" : "/onboarding"}
      onClick={() => {
        if (getActiveChildId() === DEMO_CHILD_ID) exitDemo();
      }}
      className={buttonVariants({ size: "lg" })}
    >
      <Play aria-hidden="true" />
      {returning ? t.landing.keepLearning : t.landing.startLearning}
    </Link>
  );
}

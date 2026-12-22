// components/landing/DemoButton.tsx
// Responsibility: opens the app with a sample child, skipping onboarding.

"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { useRouter } from "next/navigation";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { startDemo } from "@/services/demo";

export function DemoButton() {
  const { t } = useLanguage();
  const router = useRouter();

  return (
    <Button
      variant="outline"
      size="lg"
      className="gap-2"
      onClick={() => {
        startDemo();
        router.push("/dashboard");
      }}
    >
      <Play className="h-5 w-5" />
      {t.landing.tryDemo}
    </Button>
  );
}

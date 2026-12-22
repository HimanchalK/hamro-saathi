// components/dashboard/FavouriteInterest.tsx
// Responsibility: small chip that surfaces the child's chosen interest as
// their current favourite theme. Used to reaffirm "you belong here".

import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Interest } from "@/types";

interface FavouriteInterestProps {
  interest: Interest;
  className?: string;
}

const EMOJI: Record<Interest, string> = {
  dinosaur: "🦕",
  vehicle: "🚗",
  animal: "🐾",
};

export function FavouriteInterest({ interest, className }: FavouriteInterestProps) {
  const { t } = useLanguage();

  return (
    <Card className={cn("rounded-2xl bg-secondary/30", className)}>
      <CardContent className="p-5 sm:p-6 flex items-center gap-3">
        <span aria-hidden="true" className="text-2xl">
          {EMOJI[interest]}
        </span>
        <div className="space-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {t.dashboard.favourite}
          </p>
          <p className="font-heading text-base font-medium text-foreground">
            {t.interests[interest]}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

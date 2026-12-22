// components/dashboard/ProgressCard.tsx
import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatNumber } from "@/i18n/format";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  completed: number;
  total: number;
  className?: string;
}

export function ProgressCard({ completed, total, className }: ProgressCardProps) {
  const { language, t } = useLanguage();
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getEncouragement = () => {
    if (percentage === 0) return t.dashboard.encourageStart;
    if (percentage < 50) return t.dashboard.encourageSteady;
    if (percentage < 100) return t.dashboard.encourageHalf;
    return t.dashboard.encourageDone;
  };

  return (
    <Card className={cn("w-full rounded-2xl bg-card shadow-subtle", className)}>
      <CardContent className="p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              {t.dashboard.progress}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {t.dashboard.completedOf(completed, total)}
            </p>
          </div>
          <span className="text-3xl font-bold text-primary">{formatNumber(percentage, language)}%</span>
        </div>

        <Progress
          value={percentage}
          aria-label={t.dashboard.progress}
          className="h-2.5 rounded-full" />

        <p className="text-sm text-muted-foreground italic">
          {getEncouragement()}
        </p>
      </CardContent>
    </Card>
  );
}

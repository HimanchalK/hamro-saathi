import { useLanguage } from "@/i18n/useLanguage";

// ProgressBar.tsx
interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const { t } = useLanguage();
  const percent = total > 0 ? ((current + 1) / total) * 100 : 0;

  return (
    <div className="w-full space-y-1">
      <p className="text-base text-foreground">
        {t.activity.questionProgress(current + 1, total)}
      </p>
      <div aria-hidden="true" className="w-full h-3 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

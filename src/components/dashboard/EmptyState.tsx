// components/dashboard/EmptyState.tsx
import { useLanguage } from "@/i18n/useLanguage";
import { Card, CardContent } from "@/components/ui/card";
import { PackageOpen } from "lucide-react";

export function EmptyState() {
  const { t } = useLanguage();
  return (
    <Card className="w-full rounded-2xl border-dashed border-2 border-border bg-transparent">
      <CardContent className="flex flex-col items-center text-center p-10 sm:p-14 space-y-5">
        <div className="p-4 rounded-full bg-muted">
          <PackageOpen className="h-10 w-10 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-foreground">
            {t.dashboard.noLessons}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            {t.dashboard.noLessonsBody}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

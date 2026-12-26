// components/parent/OfflineUse.tsx
// Responsibility: tell parents whether the app can be used without internet.

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";
import { prepareOffline, type OfflineStatus } from "@/offline/register";

export function OfflineUse() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<OfflineStatus>("checking");

  useEffect(() => {
    let cancelled = false;
    prepareOffline().then((result) => {
      if (!cancelled) setStatus(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Card>
      <CardContent className="space-y-3 py-5">
        <h3 className="text-lg font-semibold">{t.offline.title}</h3>
        <p role="status" className="text-base font-medium text-foreground">
          {t.offline.status[status]}
        </p>
        <p className="text-base text-muted-foreground">{t.offline.body}</p>
        <p className="text-base text-muted-foreground">{t.offline.safari}</p>
      </CardContent>
    </Card>
  );
}

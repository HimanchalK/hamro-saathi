// components/parent/SavedData.tsx
// Responsibility: tell parents what is stored and where, and let them erase it.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";
import { deleteSavedData } from "@/services/privacy";

const BUTTON =
  "h-12 rounded-2xl border border-border px-5 text-sm text-foreground transition-all hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export function SavedData() {
  const { t } = useLanguage();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  return (
    <Card className="rounded-2xl bg-card">
      <CardContent className="space-y-3 p-5 sm:p-6">
        <h2 className="text-lg font-semibold">{t.parent.dataTitle}</h2>
        <p className="text-sm text-muted-foreground">{t.parent.dataBody}</p>

        {confirming ? (
          <div className="space-y-3">
            <p role="alert" className="text-sm font-medium text-foreground">
              {t.parent.dataConfirm}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                autoFocus
                className={BUTTON}
                onClick={() => setConfirming(false)}
              >
                {t.parent.dataKeep}
              </button>
              <button
                type="button"
                className={BUTTON}
                onClick={() => {
                  deleteSavedData();
                  router.push("/");
                }}
              >
                {t.parent.dataDeleteNow}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className={BUTTON}
            onClick={() => setConfirming(true)}
          >
            {t.parent.dataDelete}
          </button>
        )}
      </CardContent>
    </Card>
  );
}

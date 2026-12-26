// components/parent/SavedData.tsx
// Responsibility: tell parents what is stored and where, and let them erase it.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/useLanguage";
import { deleteSavedData } from "@/services/privacy";

export function SavedData() {
  const { t } = useLanguage();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  return (
    <Card>
      <CardContent className="space-y-3 py-5">
        <h3 className="text-lg font-semibold">{t.parent.dataTitle}</h3>
        <p className="text-base text-muted-foreground">{t.parent.dataBody}</p>

        {confirming ? (
          <div className="space-y-3">
            <p role="alert" className="text-base font-medium text-foreground">
              {t.parent.dataConfirm}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                autoFocus
                onClick={() => setConfirming(false)}
              >
                {t.parent.dataKeep}
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  deleteSavedData();
                  router.push("/");
                }}
              >
                {t.parent.dataDeleteNow}
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            onClick={() => setConfirming(true)}
          >
            {t.parent.dataDelete}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

// components/activity/Hint.tsx
// Responsibility: an optional hint, shown only when the child asks. Using it
// is not recorded and costs nothing.

import { Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";

interface HintProps {
  text: string | null; // null until the child asks
  onAsk: () => void;
}

export function Hint({ text, onAsk }: HintProps) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-11 flex-wrap items-center justify-center gap-3">
      <Button variant="outline" className="h-11 gap-2 px-4" onClick={onAsk}>
        <Lightbulb aria-hidden="true" />
        {t.activity.hint}
      </Button>
      <p role="status" className="text-base text-foreground empty:hidden">
        {text}
      </p>
    </div>
  );
}

// components/speech/ListenButton.tsx
// Responsibility: read one piece of the app's own text aloud when pressed.

import { useEffect } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSpeech } from "@/hooks/useSpeech";
import { useLanguage } from "@/i18n/useLanguage";

export function ListenButton({ text }: { text: string }) {
  const { t } = useLanguage();
  const speak = useSpeech();

  // Leaving the screen, or moving to other text, also ends the sound.
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [text]);

  if (!speak) return null;
  return (
    <Button variant="outline" onClick={() => speak(text)}>
      <Volume2 aria-hidden="true" />
      {t.common.listen}
    </Button>
  );
}

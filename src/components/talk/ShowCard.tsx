// components/talk/ShowCard.tsx
// Responsibility: one card filling the screen, so a child can hold up the
// device and someone else can read what they mean. It stays until closed.

import { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { ListenButton } from "@/components/speech/ListenButton";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";

interface ShowCardProps {
  image?: string;
  sentence: string;
  // the family's own words are never read aloud (see hooks/useSpeech.ts)
  canListen: boolean;
  onClose: () => void;
}

export function ShowCard({ image, sentence, canListen, onClose }: ShowCardProps) {
  const { t } = useLanguage();

  // A native dialog keeps the focus inside, closes with Escape, and returns
  // the focus to the card that opened it. A layout effect, because closing only
  // returns the focus while the dialog is still on the page.
  const dialogRef = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="show-card"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background text-foreground"
    >
      <div className="flex min-h-full flex-col items-center justify-center gap-8 p-6 text-center">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is
          <img
            src={`/images/${image}`}
            alt=""
            className="size-56 object-contain p-2 sm:size-80"
          />
        ) : null}
        <p
          id="show-card"
          className="max-w-3xl font-heading text-4xl font-semibold leading-snug wrap-anywhere sm:text-6xl sm:leading-snug"
        >
          {sentence}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {canListen ? <ListenButton text={sentence} /> : null}
          <Button autoFocus onClick={onClose}>
            <X aria-hidden="true" />
            {t.common.close}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

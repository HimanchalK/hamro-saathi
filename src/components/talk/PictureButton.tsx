// components/talk/PictureButton.tsx
// Responsibility: one large picture with its word, used wherever a child or
// parent picks a picture card.

import { cn } from "@/lib/utils";

interface PictureButtonProps {
  image?: string; // none for a card in the family's own words
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function PictureButton({ image, label, onClick, disabled }: PictureButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex h-full min-h-28 w-full flex-col items-center justify-center gap-1.5 rounded-2xl bg-card p-2 sm:p-3 text-center ring-1 ring-border outline-none hover:ring-2 hover:ring-foreground/40 focus-visible:ring-3 focus-visible:ring-ring disabled:opacity-50",
      )}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is
        <img src={`/images/${image}`} alt="" className="size-20 object-contain p-1 sm:size-24 md:size-20 lg:size-24" />
      ) : null}
      <span className="text-base font-medium leading-snug text-foreground wrap-anywhere">
        {label}
      </span>
    </button>
  );
}

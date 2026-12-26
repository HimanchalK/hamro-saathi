import { cn } from "@/lib/utils";

interface ImageOptionProps {
  imageName: string;
  label: string;
  hinted: boolean;
  onSelect: () => void;
}

export function ImageOption({
  imageName,
  label,
  hinted,
  onSelect,
}: ImageOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "aspect-square rounded-2xl border-2 border-border bg-card p-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring hover:border-foreground/50 active:scale-95 transition-transform",
        hinted && "border-4 border-dashed border-primary",
      )}
    >
      <img
        src={`/images/${imageName}`}
        alt={label}
        className="w-full h-full object-contain"
      />
    </button>
  );
}

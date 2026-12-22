interface ImageOptionProps {
  imageName: string;
  label: string;
  onSelect: () => void;
}

export function ImageOption({ imageName, label, onSelect }: ImageOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="aspect-square rounded-2xl border-2 border-border bg-card p-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring active:scale-95 transition-transform"
    >
      <img
        src={`/images/${imageName}`}
        alt={label}
        className="w-full h-full object-contain"
      />
    </button>
  );
}

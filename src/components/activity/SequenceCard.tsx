import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";

interface SequenceCardProps {
  id: string;
  imageName: string;
  label: string;
  roleDescription: string;
  selected: boolean;
  onSelect: () => void;
}

export function SequenceCard({
  id,
  imageName,
  label,
  roleDescription,
  selected,
  onSelect,
}: SequenceCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, attributes: { roleDescription } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      aria-pressed={selected || isDragging}
      onClick={onSelect}
      className={cn(
        "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 shrink-0 rounded-xl border-2 border-border bg-card p-2 shadow-sm touch-none cursor-grab active:cursor-grabbing outline-none focus-visible:ring-3 focus-visible:ring-ring",
        selected && "border-primary bg-primary/10 ring-3 ring-primary/40",
      )}
    >
      <img
        src={`/images/${imageName}`}
        alt={label}
        className="w-full h-full object-contain pointer-events-none select-none"
        draggable={false}
      />
    </div>
  );
}

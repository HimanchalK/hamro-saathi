// components/activity/SequencingActivity.tsx
// Responsibility: put pictures in order. Works three ways: dragging, tapping a
// picture and then its new place, or the keyboard (space, arrows, space).

import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useLanguage } from "@/i18n/useLanguage";
import { shuffle } from "@/lib/shuffle";
import { LessonItem } from "@/types/activity";
import { Hint } from "@/components/activity/Hint";
import { SequenceCard } from "@/components/activity/SequenceCard";

interface SequencingActivityProps {
  item: LessonItem;
  onAnswer: (isCorrect: boolean) => void;
}

// Never start a child on an already solved sequence.
function scramble(correct: string[]): string[] {
  let order = shuffle(correct);
  while (correct.length > 1 && order.every((img, i) => img === correct[i])) {
    order = shuffle(correct);
  }
  return order;
}

export function SequencingActivity({
  item,
  onAnswer,
}: SequencingActivityProps) {
  const { language, t } = useLanguage();
  const [order, setOrder] = useState(() => scramble(item.options));
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [hint, setHint] = useState<string | null>(null);

  const sensors = useSensors(
    // A small movement is needed before dragging, so taps still count as taps.
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const name = (id: UniqueIdentifier) => item.labels[id][language];
  const position = (id: UniqueIdentifier) => order.indexOf(String(id)) + 1;

  function move(from: string, to: string) {
    setHint(null); // it may no longer match the new order
    setOrder((current) =>
      arrayMove(current, current.indexOf(from), current.indexOf(to)),
    );
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (over && active.id !== over.id) {
      move(String(active.id), String(over.id));
    }
  }

  function handleTap(id: string) {
    if (selected === null) {
      setSelected(id);
      setStatus(t.activity.sequencePicked(name(id), position(id), order.length));
      return;
    }
    if (selected === id) {
      setStatus(t.activity.sequenceCancelled(name(id)));
    } else {
      move(selected, id);
      setStatus(
        t.activity.sequenceMoved(name(selected), position(id), order.length),
      );
    }
    setSelected(null);
  }

  // Names the picture for the first place that is not filled correctly yet.
  function showHint() {
    const place = item.options.findIndex((image, i) => image !== order[i]);
    setHint(
      place === -1
        ? t.activity.sequenceHintReady
        : t.activity.sequenceHintStep(place + 1, name(item.options[place])),
    );
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) =>
      t.activity.sequencePicked(name(active.id), position(active.id), order.length),
    onDragOver: ({ active, over }) =>
      over
        ? t.activity.sequenceMoved(name(active.id), position(over.id), order.length)
        : undefined,
    onDragEnd: ({ active, over }) =>
      over
        ? t.activity.sequenceMoved(name(active.id), position(over.id), order.length)
        : t.activity.sequenceCancelled(name(active.id)),
    onDragCancel: ({ active }) => t.activity.sequenceCancelled(name(active.id)),
  };

  return (
    <div className="flex flex-col items-center gap-6 flex-1 justify-center px-4">
      <div className="space-y-2 text-center">
        <h1 id="activity-prompt" className="text-xl sm:text-2xl font-medium">
          {item.prompt[language]}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t.activity.sequenceHelp}
        </p>
        {item.note ? (
          <p className="text-sm text-muted-foreground">
            {item.note[language]}
          </p>
        ) : null}
      </div>

      <DndContext
        id="sequence"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={() => setSelected(null)}
        onDragEnd={handleDragEnd}
        accessibility={{
          announcements,
          screenReaderInstructions: { draggable: t.activity.sequenceKeyboard },
        }}
      >
        <SortableContext items={order} strategy={rectSortingStrategy}>
          <div className="flex gap-2 sm:gap-3 flex-wrap justify-center max-w-3xl mx-auto">
            {order.map((imageName) => (
              <SequenceCard
                key={imageName}
                id={imageName}
                imageName={imageName}
                label={name(imageName)}
                roleDescription={t.activity.sequenceCard}
                selected={selected === imageName}
                onSelect={() => handleTap(imageName)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <p role="status" className="sr-only">
        {status}
      </p>

      <Hint text={hint} onAsk={showHint} />

      <button
        type="button"
        onClick={() =>
          onAnswer(order.every((image, i) => image === item.options[i]))
        }
        className="w-full max-w-xs py-3 rounded-2xl bg-primary text-primary-foreground text-base font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 transition-transform"
      >
        {t.activity.check}
      </button>
    </div>
  );
}

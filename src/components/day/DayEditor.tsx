// components/day/DayEditor.tsx
// Responsibility: choose, order and remove what is in the day plan. Every
// change is saved at once, so leaving never loses anything.

import { useState } from "react";
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from "lucide-react";
import { PlanPicture, planLabel } from "@/components/day/PlanPicture";
import { PictureButton } from "@/components/talk/PictureButton";
import { PICTURE_GRID } from "@/components/talk/TalkBoard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DAY_CARDS, EXAMPLE_DAYS, type DayCardId } from "@/data/cards";
import { useFocusNext } from "@/hooks/useFocusNext";
import { useLanguage } from "@/i18n/useLanguage";
import {
  MAX_PLAN_ITEMS,
  MAX_PLAN_TEXT,
  moveItem,
  newItem,
  type PlanItem,
} from "@/services/plan";

const CARD_IDS = Object.keys(DAY_CARDS) as DayCardId[];
const EXAMPLES = Object.keys(EXAMPLE_DAYS) as (keyof typeof EXAMPLE_DAYS)[];

interface DayEditorProps {
  items: PlanItem[];
  onChange: (edit: (saved: PlanItem[]) => PlanItem[]) => void;
  onFinish: () => void;
}

export function DayEditor({ items, onChange, onFinish }: DayEditorProps) {
  const { language, t } = useLanguage();
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const focusNext = useFocusNext();
  const full = items.length >= MAX_PLAN_ITEMS;

  function add(item: PlanItem) {
    if (full) return;
    // every add button is about to be disabled
    if (items.length + 1 === MAX_PLAN_ITEMS) focusNext("day-add");
    onChange((saved) =>
      saved.length < MAX_PLAN_ITEMS ? [...saved, item] : saved,
    );
    setStatus(t.day.added(planLabel(item, language)));
  }

  function start(name: (typeof EXAMPLES)[number]) {
    focusNext("day-edit");
    onChange((saved) =>
      saved.length === 0
        ? EXAMPLE_DAYS[name].map((card) => newItem({ card }))
        : saved,
    );
    setStatus(t.day.added(t.day.example[name]));
  }

  function remove(index: number) {
    const neighbour = items[index + 1] ?? items[index - 1];
    focusNext(neighbour ? `day-remove-${neighbour.id}` : "day-examples");
    onChange((saved) => saved.filter((i) => i.id !== items[index].id));
    setStatus(t.day.removed(planLabel(items[index], language)));
  }

  function move(index: number, by: -1 | 1) {
    // at either end the button just pressed is disabled, so use the other one
    const target = index + by;
    const up = target === items.length - 1 || (by === -1 && target !== 0);
    focusNext(`day-${up ? "up" : "down"}-${items[index].id}`);
    onChange((saved) => moveItem(saved, items[index].id, by));
    setStatus(t.day.moved(planLabel(items[index], language), index + 1 + by));
  }

  return (
    <div className="space-y-8">
      <p role="status" className="sr-only">
        {status}
      </p>

      {items.length === 0 ? (
        <section className="space-y-3 rounded-3xl bg-day-soft p-5 ring-1 ring-border">
          <h2 id="day-examples" tabIndex={-1} className="text-2xl font-semibold outline-none">
            {t.day.examples}
          </h2>
          <p className="text-base text-muted-foreground">{t.day.examplesIntro}</p>
          <div className="flex flex-wrap gap-3">
            {EXAMPLES.map((name) => (
              <Button
                key={name}
                variant="outline"
                onClick={() => start(name)}
              >
                {t.day.example[name]}
              </Button>
            ))}
          </div>
        </section>
      ) : (
        <section aria-labelledby="day-edit" className="space-y-3">
          <h2 id="day-edit" tabIndex={-1} className="text-2xl font-semibold outline-none">
            {t.day.list}
          </h2>
          <ol className="space-y-2">
            {items.map((item, index) => {
              const label = planLabel(item, language);
              return (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center gap-3 rounded-2xl bg-card px-4 py-2 ring-1 ring-border"
                >
                  <PlanPicture item={item} className="size-14 shrink-0 object-contain p-1" />
                  <span className="min-w-28 flex-1 text-lg font-medium wrap-anywhere">{label}</span>
                  <span className="flex gap-2">
                    <Button
                      variant="outline"
                      id={`day-up-${item.id}`}
                      aria-label={t.day.moveUp(label)}
                      disabled={index === 0}
                      onClick={() => move(index, -1)}
                    >
                      <ArrowUp aria-hidden="true" />
                    </Button>
                    <Button
                      variant="outline"
                      id={`day-down-${item.id}`}
                      aria-label={t.day.moveDown(label)}
                      disabled={index === items.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      <ArrowDown aria-hidden="true" />
                    </Button>
                    <Button
                      variant="outline"
                      id={`day-remove-${item.id}`}
                      aria-label={t.day.remove(label)}
                      onClick={() => remove(index)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </span>
                </li>
              );
            })}
          </ol>
          <Button size="lg" onClick={onFinish}>
            <Check aria-hidden="true" />
            {t.day.finish}
          </Button>
        </section>
      )}

      <section aria-labelledby="day-add" className="space-y-3">
        <div>
          <h2 id="day-add" tabIndex={-1} className="text-2xl font-semibold outline-none">
            {t.day.add}
          </h2>
          <p className="text-base text-muted-foreground">
            {full ? t.day.full(MAX_PLAN_ITEMS) : t.day.addIntro}
          </p>
        </div>
        <div className={PICTURE_GRID}>
          {CARD_IDS.map((card) => (
            <PictureButton
              key={card}
              image={DAY_CARDS[card].image}
              label={DAY_CARDS[card].label[language]}
              disabled={full}
              onClick={() => add(newItem({ card }))}
            />
          ))}
        </div>
        <form
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(event) => {
            event.preventDefault();
            if (!text.trim()) return;
            focusNext("day-own"); // the button is disabled until there is text
            add(newItem({ text: text.trim() }));
            setText("");
          }}
        >
          <label className="flex-1 space-y-1 text-base">
            <span>{t.day.ownLabel}</span>
            <Input
              id="day-own"
              value={text}
              maxLength={MAX_PLAN_TEXT}
              onChange={(event) => setText(event.target.value)}
              className="h-12 px-4 text-lg"
            />
          </label>
          <Button
            type="submit"
            variant="outline"
            className="min-h-12"
            disabled={full || !text.trim()}
          >
            <Plus aria-hidden="true" />
            {t.day.addOwn}
          </Button>
        </form>
      </section>
    </div>
  );
}

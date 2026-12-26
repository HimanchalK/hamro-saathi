// components/day/DayPlan.tsx
// Responsibility: a picture plan of the day that a family makes together. It
// shows what is now and what comes next, and only changes when someone
// changes it: there are no clock times, reminders or automatic resets.

import { useState } from "react";
import { Pencil, Printer, RotateCcw } from "lucide-react";
import { DayEditor } from "@/components/day/DayEditor";
import { DayList } from "@/components/day/DayList";
import { NowNext } from "@/components/day/NowNext";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { getPlan, savePlan, type PlanItem } from "@/services/plan";

export function DayPlan({ childId }: { childId: string }) {
  const { t } = useLanguage();
  const [items, setItems] = useState(() => getPlan(childId));
  const [editing, setEditing] = useState(items.length === 0);

  function change(next: PlanItem[]) {
    savePlan(childId, next);
    setItems(next);
  }

  if (editing) {
    return (
      <DayEditor items={items} onChange={change} onFinish={() => setEditing(false)} />
    );
  }

  const toggle = (id: string) =>
    change(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  return (
    <div className="space-y-8">
      <NowNext items={items} onDone={toggle} />
      <DayList items={items} onToggle={toggle} />
      <div className="no-print flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => setEditing(true)}>
          <Pencil aria-hidden="true" />
          {t.day.edit}
        </Button>
        {items.some((i) => i.done) ? (
          <Button
            variant="outline"
            onClick={() => change(items.map((i) => ({ ...i, done: false })))}
          >
            <RotateCcw aria-hidden="true" />
            {t.day.restart}
          </Button>
        ) : null}
        <Button variant="outline" onClick={() => window.print()}>
          <Printer aria-hidden="true" />
          {t.day.print}
        </Button>
      </div>
    </div>
  );
}

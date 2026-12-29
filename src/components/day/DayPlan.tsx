// components/day/DayPlan.tsx
// Responsibility: a picture plan of the day that a family makes together. It
// shows what is now and what comes next, and only changes when someone
// changes it: there are no clock times, reminders or automatic resets.

import { useEffect, useState } from "react";
import { Pencil, Printer, RotateCcw } from "lucide-react";
import { DayEditor } from "@/components/day/DayEditor";
import { DayList } from "@/components/day/DayList";
import { NowNext } from "@/components/day/NowNext";
import { Button } from "@/components/ui/button";
import { useFocusNext } from "@/hooks/useFocusNext";
import { useLanguage } from "@/i18n/useLanguage";
import { getPlan, savePlan, type PlanItem } from "@/services/plan";

export function DayPlan({ childId }: { childId: string }) {
  const { t } = useLanguage();
  const [items, setItems] = useState(() => getPlan(childId));
  const focusNext = useFocusNext();
  const [editing, setEditing] = useState(items.length === 0);

  // The plan can be open in two tabs, so every change starts from what is
  // saved now, not from what this tab last showed.
  function change(edit: (saved: PlanItem[]) => PlanItem[]) {
    const next = edit(getPlan(childId));
    savePlan(childId, next);
    setItems(next);
  }

  useEffect(() => {
    function refresh() {
      const saved = getPlan(childId);
      setItems(saved);
      if (saved.length === 0) setEditing(true);
    }
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [childId]);

  if (editing) {
    return (
      <DayEditor
        items={items}
        onChange={change}
        onFinish={() => {
          focusNext("day-now");
          setEditing(false);
        }}
      />
    );
  }

  const toggle = (id: string) =>
    change((saved) => saved.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));

  return (
    <div className="space-y-8">
      <NowNext
        items={items}
        onDone={(id) => {
          // the button goes away with the last item
          if (items.filter((i) => !i.done).length === 1) focusNext("day-now");
          toggle(id);
        }}
      />
      <DayList items={items} onToggle={toggle} />
      {/* the pictures' licence asks for this on paper too */}
      <p className="hidden text-xs print:block">{t.talk.printCredit}</p>
      <div className="no-print flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => {
            focusNext("day-edit");
            setEditing(true);
          }}>
          <Pencil aria-hidden="true" />
          {t.day.edit}
        </Button>
        {items.some((i) => i.done) ? (
          <Button
            variant="outline"
            onClick={() => {
              focusNext("day-now");
              change((saved) => saved.map((i) => ({ ...i, done: false })));
            }}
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

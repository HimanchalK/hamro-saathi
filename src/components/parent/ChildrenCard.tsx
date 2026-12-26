// components/parent/ChildrenCard.tsx
// Responsibility: the profiles on this device, for siblings or a classroom:
// show another one, add, rename, or remove one child's data.

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/i18n/useLanguage";
import {
  MAX_NAME_LENGTH,
  removeChild,
  renameChild,
} from "@/services/children";
import { setActiveChildId } from "@/services/session";
import type { Child } from "@/types";

type Editing = { id: string; action: "rename" | "remove" } | null;

export function ChildrenCard({
  profiles,
  activeId,
  onChange,
}: {
  profiles: readonly Child[];
  activeId: string | null;
  onChange: () => void;
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const text = t.parent.children;
  const [editing, setEditing] = useState<Editing>(null);
  const [name, setName] = useState("");
  // the element to focus once the list has been drawn again
  const focusNext = useRef<string | null>(null);

  useEffect(() => {
    if (!focusNext.current) return;
    document.getElementById(focusNext.current)?.focus();
    focusNext.current = null;
  });

  function close(focusId: string) {
    focusNext.current = focusId;
    setEditing(null);
  }

  function rename(event: FormEvent, id: string) {
    event.preventDefault();
    if (!name.trim()) return;
    renameChild(id, name);
    close(`rename-${id}`);
    onChange();
  }

  function remove(id: string) {
    if (removeChild(id) === null) {
      router.push("/onboarding");
      return;
    }
    close("children-title");
    onChange();
  }

  return (
    <Card>
      <CardContent className="space-y-4 py-5">
        <h3
          id="children-title"
          tabIndex={-1}
          className="text-lg font-semibold outline-none"
        >
          {text.title}
        </h3>

        <ul className="space-y-3">
          {profiles.map((child) => {
            const active = child.id === activeId;
            const action = editing?.id === child.id ? editing.action : null;
            return (
              <li
                key={child.id}
                className="space-y-3 rounded-xl bg-muted/40 p-3"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="min-w-0 flex-1 basis-40 break-words text-base font-medium text-foreground">
                    {child.name}
                    {active ? (
                      <span className="flex items-center gap-1.5 text-sm font-normal text-primary">
                        <Check aria-hidden="true" className="size-4" />
                        {text.active}
                      </span>
                    ) : null}
                  </p>

                  {action === null ? (
                    <div className="flex flex-wrap gap-2">
                      {active ? null : (
                        <Button
                          aria-label={text.forName(child.name, text.show)}
                          onClick={() => {
                            focusNext.current = "children-title";
                            setEditing(null);
                            setActiveChildId(child.id);
                          }}
                        >
                          {text.show}
                        </Button>
                      )}
                      <Button
                        id={`rename-${child.id}`}
                        variant="outline"
                        aria-label={text.forName(child.name, text.rename)}
                        onClick={() => {
                          setName(child.name);
                          setEditing({ id: child.id, action: "rename" });
                        }}
                      >
                        {text.rename}
                      </Button>
                      <Button
                        id={`remove-${child.id}`}
                        variant="outline"
                        aria-label={text.forName(child.name, text.remove)}
                        onClick={() =>
                          setEditing({ id: child.id, action: "remove" })
                        }
                      >
                        {text.remove}
                      </Button>
                    </div>
                  ) : null}
                </div>

                {action === "rename" ? (
                  <form
                    className="flex flex-wrap items-end gap-2"
                    onSubmit={(event) => rename(event, child.id)}
                  >
                    <label className="min-w-48 flex-1 space-y-1 text-sm text-foreground">
                      {text.nameLabel}
                      <Input
                        autoFocus
                        value={name}
                        maxLength={MAX_NAME_LENGTH}
                        className="h-11 bg-background text-base"
                        onChange={(e) => setName(e.target.value)}
                        // Enter also confirms a word in a Nepali keyboard
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && e.nativeEvent.isComposing) {
                            e.preventDefault();
                          }
                        }}
                      />
                    </label>
                    <Button type="submit">{text.save}</Button>
                    <Button
                      variant="outline"
                      onClick={() => close(`rename-${child.id}`)}
                    >
                      {text.cancel}
                    </Button>
                  </form>
                ) : null}

                {action === "remove" ? (
                  <div className="space-y-3">
                    <p
                      role="alert"
                      className="text-sm font-medium text-foreground"
                    >
                      {text.removeConfirm(child.name)}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        autoFocus
                        variant="outline"
                        onClick={() => close(`remove-${child.id}`)}
                      >
                        {text.keep}
                      </Button>
                      <Button
                        variant="destructive"
                        className="h-auto whitespace-normal py-2"
                        onClick={() => remove(child.id)}
                      >
                        {text.removeNow(child.name)}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <Link
          href="/onboarding"
          className={buttonVariants({ variant: "outline" })}
        >
          {text.add}
        </Link>
      </CardContent>
    </Card>
  );
}

// components/talk/TalkBoard.tsx
// Responsibility: picture cards a child can use to say something without
// speaking. What is chosen is not saved or counted.

import { useState } from "react";
import { Check, Pencil, Plus, Printer, Trash2 } from "lucide-react";
import { PictureButton } from "@/components/talk/PictureButton";
import { ShowCard } from "@/components/talk/ShowCard";
import { TalkPrint } from "@/components/talk/TalkPrint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TALK_CARDS, type TalkCard, type TalkGroup } from "@/data/cards";
import { useFocusNext } from "@/hooks/useFocusNext";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";
import {
  addOwnCard,
  getOwnCards,
  MAX_OWN_CARDS,
  MAX_OWN_TEXT,
  removeOwnCard,
  type OwnCard,
} from "@/services/ownCards";

const GROUPS: readonly TalkGroup[] = ["now", "needs", "answers", "feelings"];
export const PICTURE_GRID = 
  "grid grid-cols-2 gap-2.5 min-[340px]:grid-cols-3 sm:gap-3 md:grid-cols-6";

export function TalkBoard({ childId }: { childId: string }) {
  const { language, t } = useLanguage();
  const [shown, setShown] = useState<TalkCard | OwnCard | null>(null);
  const [own, setOwn] = useState(() => getOwnCards(childId));
  const [text, setText] = useState("");
  // Removing is a separate step, so a child reaching for a card cannot delete it.
  const [removing, setRemoving] = useState(false);
  const [status, setStatus] = useState("");
  const focusNext = useFocusNext();

  function add() {
    if (!text.trim()) return;
    const next = addOwnCard(childId, text);
    // the button is disabled until there is text, and the form goes when full
    focusNext(next.length < MAX_OWN_CARDS ? "talk-own-text" : "talk-own");
    setOwn(next);
    setStatus(t.talk.added(text.trim()));
    setText("");
  }

  function remove(index: number) {
    const neighbour = own[index + 1] ?? own[index - 1];
    focusNext(neighbour ? `talk-remove-${neighbour.id}` : "talk-own");
    setOwn(removeOwnCard(childId, own[index].id));
    setStatus(t.talk.removed(own[index].text));
    if (!neighbour) setRemoving(false);
  }

  return (
    <>
      <div className="no-print space-y-10">
        <p role="status" className="sr-only">
          {status}
        </p>
        {GROUPS.map((group) => (
          <section
            key={group}
            aria-labelledby={`talk-${group}`}
            className={cn(
              "space-y-3",
              // what may be needed in a hurry stands out
              group === "now" && "rounded-3xl bg-talk-soft p-4 ring-1 ring-border sm:p-5",
            )}
          >
            <h2 id={`talk-${group}`} className="text-2xl font-semibold">
              {t.talk.groups[group]}
            </h2>
            <div className={PICTURE_GRID}>
              {TALK_CARDS[group].map((card) => (
                <PictureButton
                  key={card.id}
                  image={card.image}
                  label={card.label[language]}
                  onClick={() => setShown(card)}
                />
              ))}
            </div>
          </section>
        ))}

        <section aria-labelledby="talk-own" className="space-y-3">
          <div>
            <h2 id="talk-own" tabIndex={-1} className="text-2xl font-semibold outline-none">
              {t.talk.own}
            </h2>
            <p className="text-base text-muted-foreground">{t.talk.ownIntro}</p>
          </div>

          {own.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {own.map((card, index) => (
                <li key={card.id} className="flex items-stretch gap-2">
                  <button
                    type="button"
                    onClick={() => setShown(card)}
                    className="min-h-16 flex-1 rounded-2xl bg-card px-4 py-3 text-left text-lg font-medium ring-1 ring-border outline-none wrap-anywhere hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
                  >
                    {card.text}
                  </button>
                  {removing ? (
                    <Button
                      id={`talk-remove-${card.id}`}
                      variant="outline"
                      aria-label={t.talk.remove(card.text)}
                      onClick={() => remove(index)}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}

          {own.length < MAX_OWN_CARDS ? (
            <form
              className="flex flex-col gap-3 sm:flex-row sm:items-end"
              onSubmit={(event) => {
                event.preventDefault();
                add();
              }}
            >
              <label className="flex-1 space-y-1 text-base">
                <span>{t.talk.ownLabel}</span>
                <Input
                  id="talk-own-text"
                  value={text}
                  maxLength={MAX_OWN_TEXT}
                  onChange={(event) => setText(event.target.value)}
                  className="h-12 rounded-2xl bg-card px-4 text-lg"
                />
              </label>
              <Button type="submit" variant="outline" className="min-h-12" disabled={!text.trim()}>
                <Plus aria-hidden="true" />
                {t.talk.add}
              </Button>
            </form>
          ) : null}

          {own.length > 0 ? (
            <Button variant="outline" onClick={() => setRemoving(!removing)}>
              {removing ? <Check aria-hidden="true" /> : <Pencil aria-hidden="true" />}
              {removing ? t.talk.editDone : t.talk.edit}
            </Button>
          ) : null}
        </section>

        <section aria-labelledby="talk-paper" className="space-y-3">
          <div>
            <h2 id="talk-paper" className="text-2xl font-semibold">
              {t.talk.paper}
            </h2>
            <p className="text-base text-muted-foreground">{t.talk.paperIntro}</p>
          </div>
          <Button variant="outline" onClick={() => window.print()}>
            <Printer aria-hidden="true" />
            {t.talk.print}
          </Button>
        </section>

        {shown ? (
          <ShowCard
            image={"image" in shown ? shown.image : undefined}
            sentence={"sentence" in shown ? shown.sentence[language] : shown.text}
            canListen={"sentence" in shown}
            onClose={() => setShown(null)}
          />
        ) : null}
      </div>
      <TalkPrint groups={GROUPS} own={own} />
    </>
  );
}

// components/talk/TalkBoard.tsx
// Responsibility: picture cards a child can use to say something without
// speaking. What is chosen is not saved or counted.

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { PictureButton } from "@/components/talk/PictureButton";
import { ShowCard } from "@/components/talk/ShowCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TALK_CARDS, type TalkCard, type TalkGroup } from "@/data/cards";
import { useLanguage } from "@/i18n/useLanguage";
import {
  addOwnCard,
  getOwnCards,
  MAX_OWN_CARDS,
  MAX_OWN_TEXT,
  removeOwnCard,
  type OwnCard,
} from "@/services/ownCards";

const GROUPS: readonly TalkGroup[] = ["needs", "answers", "feelings"];
export const PICTURE_GRID = "grid grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5";

export function TalkBoard({ childId }: { childId: string }) {
  const { language, t } = useLanguage();
  const [shown, setShown] = useState<TalkCard | OwnCard | null>(null);
  const [own, setOwn] = useState(() => getOwnCards(childId));
  const [text, setText] = useState("");

  return (
    <div className="space-y-10">
      {GROUPS.map((group) => (
        <section key={group} aria-labelledby={`talk-${group}`} className="space-y-3">
          <h2 id={`talk-${group}`} className="text-xl font-semibold">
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
          <h2 id="talk-own" className="text-xl font-semibold">
            {t.talk.own}
          </h2>
          <p className="text-base text-muted-foreground">{t.talk.ownIntro}</p>
        </div>

        {own.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {own.map((card) => (
              <li key={card.id} className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => setShown(card)}
                  className="min-h-16 flex-1 rounded-2xl bg-card px-4 py-3 text-left text-lg font-medium ring-1 ring-border outline-none wrap-anywhere hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {card.text}
                </button>
                <Button
                  variant="outline"
                  aria-label={t.talk.remove(card.text)}
                  onClick={() => setOwn(removeOwnCard(childId, card.id))}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        ) : null}

        {own.length < MAX_OWN_CARDS ? (
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              setOwn(addOwnCard(childId, text));
              setText("");
            }}
          >
            <label className="flex-1 space-y-1 text-base">
              <span>{t.talk.ownLabel}</span>
              <Input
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
  );
}

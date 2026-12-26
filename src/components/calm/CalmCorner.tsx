// components/calm/CalmCorner.tsx
// Responsibility: a quiet place to go at any time. Everything here waits for
// the child, and none of it is saved, counted or needed for a lesson.

import { useState } from "react";
import { Breathing } from "@/components/calm/Breathing";
import { PictureButton } from "@/components/talk/PictureButton";
import { ShowCard } from "@/components/talk/ShowCard";
import { PICTURE_GRID } from "@/components/talk/TalkBoard";
import { CALM_CARDS, type TalkCard } from "@/data/cards";
import { useLanguage } from "@/i18n/useLanguage";

export function CalmCorner() {
  const { language, t } = useLanguage();
  const [shown, setShown] = useState<TalkCard | null>(null);

  return (
    <div className="space-y-10">
      <Breathing />

      <section aria-labelledby="calm-ideas" className="space-y-3">
        <div>
          <h2 id="calm-ideas" className="text-xl font-semibold">
            {t.calm.ideas}
          </h2>
          <p className="text-base text-muted-foreground">{t.calm.ideasIntro}</p>
        </div>
        <div className={PICTURE_GRID}>
          {CALM_CARDS.map((card) => (
            <PictureButton
              key={card.id}
              image={card.image}
              label={card.label[language]}
              onClick={() => setShown(card)}
            />
          ))}
        </div>
      </section>

      {shown ? (
        <ShowCard
          image={shown.image}
          sentence={shown.sentence[language]}
          canListen
          onClose={() => setShown(null)}
        />
      ) : null}
    </div>
  );
}

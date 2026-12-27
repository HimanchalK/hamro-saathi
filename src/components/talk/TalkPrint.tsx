// components/talk/TalkPrint.tsx
// Responsibility: every talk card on paper, to cut out or put on a wall.
// Hidden on screen. Black on white whatever colours are chosen on screen.

import { TALK_CARDS, type TalkGroup } from "@/data/cards";
import { useLanguage } from "@/i18n/useLanguage";
import type { OwnCard } from "@/services/ownCards";

const GRID = "grid grid-cols-3 gap-3";
const CARD =
  "flex min-h-[52mm] break-inside-avoid flex-col items-center justify-center gap-1 rounded-xl border-2 border-black p-2 text-center wrap-anywhere";

interface TalkPrintProps {
  groups: readonly TalkGroup[];
  own: readonly OwnCard[];
}

export function TalkPrint({ groups, own }: TalkPrintProps) {
  const { language, t } = useLanguage();

  return (
    <div className="hidden space-y-6 bg-white px-1 text-black print:block">
      {groups.map((group) => (
        <section key={group} className="break-inside-avoid space-y-2">
          <h2 className="text-xl font-semibold">{t.talk.groups[group]}</h2>
          <ul className={GRID}>
            {TALK_CARDS[group].map((card) => (
              <li key={card.id} className={CARD}>
                {/* eslint-disable-next-line @next/next/no-img-element -- saved for offline use as it is */}
                <img src={`/images/${card.image}`} alt="" className="size-[30mm] object-contain" />
                <span className="text-xl leading-snug font-semibold">{card.label[language]}</span>
                <span className="text-sm leading-snug">{card.sentence[language]}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {own.length > 0 ? (
        // not kept on one page: a full set is as tall as a page
        <section className="space-y-2">
          <h2 className="break-after-avoid text-xl font-semibold">{t.talk.own}</h2>
          <ul className={GRID}>
            {own.map((card) => (
              <li key={card.id} className={CARD}>
                <span className="text-2xl leading-snug font-semibold">{card.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="text-xs">{t.talk.printCredit}</p>
    </div>
  );
}

import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CALM_CARDS, DAY_CARDS, EXAMPLE_DAYS, TALK_CARDS } from "@/data/cards";
import { exitDemo, getOwnChildId, startDemo } from "@/services/demo";
import { addOwnCard, getOwnCards, MAX_OWN_CARDS, removeOwnCard } from "@/services/ownCards";
import { getPlan, moveItem, newItem, nowAndNext, savePlan } from "@/services/plan";
import { getActiveChildId, setActiveChildId } from "@/services/session";

describe("picture cards", () => {
  const cards = [...Object.values(TALK_CARDS).flat(), ...CALM_CARDS];

  it("have a picture and text in both languages", () => {
    for (const { image, label } of [...cards, ...Object.values(DAY_CARDS)]) {
      expect(existsSync(`public/images/${image}`), image).toBe(true);
      expect(label.ne.trim() && label.en.trim(), image).toBeTruthy();
    }
    for (const { sentence, id } of cards) {
      expect(sentence.ne.trim() && sentence.en.trim(), id).toBeTruthy();
    }
  });
});

describe("day plan", () => {
  const items = EXAMPLE_DAYS.morning.map((card) => newItem({ card }));

  it("shows the first two that are not done, in any ticking order", () => {
    const ticked = items.map((i, n) => ({ ...i, done: n === 0 || n === 2 }));
    expect(nowAndNext(ticked).now?.card).toBe("toilet");
    expect(nowAndNext(ticked).next?.card).toBe("dress");
    expect(nowAndNext(items.map((i) => ({ ...i, done: true })))).toEqual({});
  });

  it("moves items without losing any, and ignores moves off the end", () => {
    expect(moveItem(items, items[0].id, 1).map((i) => i.card).slice(0, 2)).toEqual(["toilet", "wake-up"]);
    expect(moveItem(items, items[0].id, -1)).toEqual(items);
    expect(moveItem(items, items[items.length - 1].id, 1)).toEqual(items);
    expect(moveItem(items, "removed in another tab", 1)).toEqual(items);
  });

  it("ignores saved cards the app no longer has", () => {
    savePlan("child", [
      ...items,
      { id: "x", card: "gone" as never, done: false },
      { id: "y", card: "gone" as never, text: "with words", done: false },
      { id: "z", done: false },
    ]);
    expect(getPlan("child")).toEqual(items);
  });
});

describe("own talk cards", () => {
  it("trims, limits and removes", () => {
    expect(addOwnCard("child", "   ")).toEqual([]);
    for (let i = 0; i < MAX_OWN_CARDS + 3; i += 1) addOwnCard("child", ` card ${i} `);
    const saved = getOwnCards("child");
    expect(saved).toHaveLength(MAX_OWN_CARDS);
    expect(saved[0].text).toBe("card 0");
    expect(removeOwnCard("child", saved[0].id)).toHaveLength(MAX_OWN_CARDS - 1);
    expect(getOwnCards("someone-else")).toEqual([]);
  });
});

describe("demo", () => {
  it("remembers the family's own profile, even when started twice", () => {
    setActiveChildId("mine");
    startDemo();
    startDemo();
    expect(getOwnChildId()).toBe("mine");
    exitDemo();
    expect(getActiveChildId()).toBe("mine");
  });

  it("keeps nothing an earlier visitor wrote", () => {
    startDemo();
    addOwnCard("demo", "someone's own words");
    startDemo();
    expect(getOwnCards("demo")).toEqual([]);
    exitDemo();
    expect(Object.keys(localStorage).filter((k) => k.endsWith(":demo"))).toEqual([]);
    expect(localStorage.getItem("hamro:children")).toBe("{}");
  });
});

// data/cards.ts
// Responsibility: the picture cards used by the talk cards, My Day and the calm
// corner. A person must check the wording in both languages.

import type { Localized } from "@/i18n/language";

export interface TalkCard {
  readonly id: string;
  readonly image: string;
  readonly label: Localized;
  // the whole sentence, shown large so someone else can read it
  readonly sentence: Localized;
}

export type TalkGroup = "now" | "answers" | "needs" | "feelings";

const card = (
  id: string,
  [labelNe, sentenceNe]: readonly [string, string],
  [labelEn, sentenceEn]: readonly [string, string],
  image = `cards/${id}.png`,
): TalkCard => ({
  id,
  image,
  label: { ne: labelNe, en: labelEn },
  sentence: { ne: sentenceNe, en: sentenceEn },
});

export const TALK_CARDS: Readonly<Record<TalkGroup, readonly TalkCard[]>> = {
  // what a child may need to say in a hurry, so it is always at the top
  now: [
    card("stop", ["रोक्नुहोस्", "कृपया रोक्नुहोस्।"], ["Stop", "Please stop."]),
    card("help", ["मद्दत", "मलाई मद्दत चाहियो।"], ["Help", "I need help."]),
    card("hurt", ["दुख्यो", "मलाई दुखेको छ।"], ["It hurts", "Something hurts."]),
    card("dont-want", ["चाहिँदैन", "मलाई यो चाहिँदैन।"], ["I don't want it", "I don't want this."]),
    card("toilet", ["शौचालय", "मलाई शौचालय जानु छ।"], ["Toilet", "I need the toilet."]),
    card("no-touch", ["नछुनुहोस्", "कृपया मलाई नछुनुहोस्।"], ["Don't touch", "Please don't touch me."]),
  ],
  answers: [
    card("yes", ["हो", "हो।"], ["Yes", "Yes."]),
    card("no", ["होइन", "होइन।"], ["No", "No."]),
    card("wait", ["पर्खनुहोस्", "कृपया एकछिन पर्खनुहोस्।"], ["Wait", "Please wait a little."]),
    card("finished", ["सकियो", "मेरो सकियो।"], ["Finished", "I am finished."]),
    card("confused", ["बुझिनँ", "मैले बुझिनँ। फेरि भन्नुहोस्।"], ["I don't understand", "I don't understand. Please say it again."]),
  ],
  needs: [
    card("water", ["पानी", "मलाई पानी चाहियो।"], ["Water", "I want water."]),
    card("rice", ["खाना", "मलाई खाना चाहियो।"], ["Food", "I want food."]),
    card("rest", ["विश्राम", "मलाई विश्राम चाहियो।"], ["Rest", "I need a rest."]),
    card("noise", ["धेरै आवाज", "यहाँ धेरै आवाज छ।"], ["Too loud", "It is too loud here."]),
    card("alone", ["एक्लै", "म केही बेर एक्लै बस्न चाहन्छु।"], ["Alone", "I want to be alone for a while."]),
    card("home", ["घर", "म घर जान चाहन्छु।"], ["Home", "I want to go home."]),
  ],
  feelings: [
    card("tired", ["थकाइ", "मलाई थकाइ लागेको छ।"], ["Tired", "I am tired."]),
    card("happy", ["खुसी", "म खुसी छु।"], ["Happy", "I am happy."]),
    card("sad", ["दुखी", "म दुखी छु।"], ["Sad", "I am sad."]),
    card("angry", ["रिस", "मलाई रिस उठेको छ।"], ["Angry", "I am angry."]),
    card("scared", ["डर", "मलाई डर लागेको छ।"], ["Scared", "I am scared."]),
    card("hot", ["गर्मी", "मलाई गर्मी भयो।"], ["Hot", "I am hot."]),
    card("cold", ["जाडो", "मलाई जाडो भयो।"], ["Cold", "I am cold."]),
  ],
};

// Things that some children find calming. Choosing one shows it to an adult.
export const CALM_CARDS: readonly TalkCard[] = [
  card("quiet-place", ["शान्त ठाउँ", "म शान्त ठाउँमा जान चाहन्छु।"], ["Quiet place", "I want to go somewhere quiet."]),
  card("headphones", ["हेडफोन", "म हेडफोन लगाउन चाहन्छु।"], ["Headphones", "I want to wear headphones."]),
  card("blanket", ["ओढ्ने", "मलाई ओढ्ने चाहियो।"], ["Blanket", "I want a blanket."]),
  card("squeeze", ["हातले थिच्ने", "म नरम कुरा हातले थिच्न चाहन्छु।"], ["Squeeze", "I want something soft to squeeze."]),
  card("stretch", ["शरीर तन्काउने", "म शरीर तन्काउन चाहन्छु।"], ["Stretch", "I want to stretch."]),
  card("walk", ["हिँड्ने", "म एकछिन हिँड्न चाहन्छु।"], ["Walk", "I want to go for a walk."]),
  card("music", ["सङ्गीत", "म सङ्गीत सुन्न चाहन्छु।"], ["Music", "I want to listen to music."]),
  card("hug", ["अँगालो", "मलाई अँगालो चाहियो।"], ["Hug", "I want a hug."]),
];

export interface DayCard {
  readonly image: string;
  readonly label: Localized;
}

const day = (image: string, ne: string, en: string): DayCard => ({
  image: `${image}.png`,
  label: { ne, en },
});

export const DAY_CARDS = {
  "wake-up": day("sequence/sequence1/sequence1", "उठ्ने", "Wake up"),
  toilet: day("cards/toilet", "शौचालय जाने", "Use the toilet"),
  "brush-teeth": day("sequence/sequence1/sequence2", "दाँत माझ्ने", "Brush teeth"),
  "wash-hands": day("sequence/sequence3/sequence14", "हात धुने", "Wash hands"),
  bathe: day("cards/bathe", "नुहाउने", "Have a bath"),
  dress: day("cards/dress", "लुगा लगाउने", "Get dressed"),
  rice: day("cards/rice", "खाना खाने", "Eat a meal"),
  snack: day("cards/snack", "खाजा खाने", "Have a snack"),
  water: day("cards/water", "पानी पिउने", "Drink water"),
  medicine: day("cards/medicine", "औषधि खाने", "Take medicine"),
  bus: day("vehicle/vehicle6", "बसमा जाने", "Go by bus"),
  school: day("cards/school", "विद्यालय", "School"),
  homework: day("cards/homework", "गृहकार्य", "Homework"),
  read: day("cards/read", "किताब पढ्ने", "Read a book"),
  draw: day("cards/draw", "चित्र बनाउने", "Draw"),
  play: day("cards/play", "खेल्ने", "Play"),
  playground: day("cards/playground", "खेल मैदान", "Playground"),
  walk: day("cards/walk", "हिँड्न जाने", "Go for a walk"),
  music: day("cards/music", "सङ्गीत सुन्ने", "Listen to music"),
  television: day("cards/television", "टिभी हेर्ने", "Watch TV"),
  grandparents: day("cards/grandparents", "हजुरबा हजुरआमा", "Grandparents"),
  visit: day("cards/visit", "कसैलाई भेट्न जाने", "Visit someone"),
  market: day("cards/market", "बजार जाने", "Go to the market"),
  doctor: day("cards/doctor", "डाक्टरकहाँ जाने", "See the doctor"),
  haircut: day("cards/haircut", "कपाल काट्ने", "Haircut"),
  home: day("cards/home", "घर फर्कने", "Go home"),
  rest: day("cards/rest", "विश्राम", "Rest"),
  change: day("cards/change", "योजना फेरियो", "A change of plan"),
  sleep: day("cards/sleep", "सुत्ने", "Sleep"),
} as const satisfies Record<string, DayCard>;

export type DayCardId = keyof typeof DAY_CARDS;

// Starting points a family can change. They are examples, not advice.
export const EXAMPLE_DAYS = {
  morning: ["wake-up", "toilet", "brush-teeth", "dress", "rice", "school"],
  evening: ["home", "wash-hands", "snack", "play", "rice", "sleep"],
} as const satisfies Record<string, readonly DayCardId[]>;

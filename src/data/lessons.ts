// data/lessons.ts
// Responsibility: the lesson path, in the order lessons unlock. Questions come
// from the JSON datasets and are matched to the child's interest at runtime.

import type { Lesson } from "@/types/activity";

export const LESSONS: readonly Lesson[] = [
  {
    id: "matching",
    activity_type: "matching",
    interest_tag: null,
    title: { ne: "जोडा मिलाउने", en: "Matching Pictures" },
    description: { ne: "उस्तै चित्र छान्नुहोस्", en: "Choose the same picture" },
    sort_order: 1,
  },
  {
    id: "counting",
    activity_type: "counting",
    interest_tag: null,
    title: { ne: "गन्ती", en: "Counting" },
    description: { ne: "चित्रमा थिचेर गन्नुहोस्", en: "Tap the picture to count" },
    sort_order: 2,
  },
  {
    id: "sequencing",
    activity_type: "sequencing",
    interest_tag: null,
    title: { ne: "क्रम मिलाउने", en: "Put in Order" },
    description: { ne: "चित्रहरू सही क्रममा राख्नुहोस्", en: "Place the pictures in the right order" },
    sort_order: 3,
  },
  {
    id: "patterns",
    activity_type: "patterns",
    interest_tag: null,
    title: { ne: "अब कुन आउँछ", en: "Patterns" },
    description: { ne: "खाली ठाउँमा आउने चित्र छान्नुहोस्", en: "Choose what comes next" },
    sort_order: 4,
  },
  {
    id: "shadows",
    activity_type: "shadows",
    interest_tag: null,
    title: { ne: "छायाँ", en: "Shadows" },
    description: { ne: "छायाँ कुन चित्रको हो, छान्नुहोस्", en: "Find the picture for each shadow" },
    sort_order: 5,
  },
];

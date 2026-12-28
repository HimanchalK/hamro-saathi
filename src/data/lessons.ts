// data/lessons.ts
// Responsibility: the lesson path, in the order lessons unlock. Questions come
// from the JSON datasets and are matched to the child's interest at runtime.

import type { Lesson } from "@/types/activity";

export const LESSONS: readonly Lesson[] = [
  {
    id: "matching",
    activity_type: "matching",
    title: { ne: "जोडा मिलाउने", en: "Matching Pictures" },
    description: { ne: "उस्तै चित्र छान्नुहोस्", en: "Choose the same picture" },
  },
  {
    id: "counting",
    activity_type: "counting",
    title: { ne: "गन्ती", en: "Counting" },
    description: { ne: "चित्रमा थिचेर गन्नुहोस्", en: "Tap the picture to count" },
  },
  {
    id: "sequencing",
    activity_type: "sequencing",
    title: { ne: "क्रम मिलाउने", en: "Put in Order" },
    description: { ne: "चित्रहरू सही क्रममा राख्नुहोस्", en: "Place the pictures in the right order" },
  },
  {
    id: "patterns",
    activity_type: "patterns",
    title: { ne: "अब कुन आउँछ", en: "Patterns" },
    description: { ne: "खाली ठाउँमा आउने चित्र छान्नुहोस्", en: "Choose what comes next" },
  },
  {
    id: "shadows",
    activity_type: "shadows",
    title: { ne: "छायाँ", en: "Shadows" },
    description: { ne: "छायाँ कुन चित्रको हो, छान्नुहोस्", en: "Find the picture for each shadow" },
  },
];

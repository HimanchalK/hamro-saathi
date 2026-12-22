// data/lessons.ts
// Responsibility: the lesson path, in the order lessons unlock. Questions come
// from the JSON datasets and are matched to the child's interest at runtime.

import type { Lesson } from "@/types/activity";

export const LESSONS: readonly Lesson[] = [
  {
    id: "matching",
    activity_type: "matching",
    interest_tag: null,
    title_np: "मिल्ने चित्र",
    description_np: "उस्तै चित्र छान्नुहोस्",
    sort_order: 1,
  },
  {
    id: "counting",
    activity_type: "counting",
    interest_tag: null,
    title_np: "गन्ती",
    description_np: "चित्रमा थिचेर गन्नुहोस्",
    sort_order: 2,
  },
  {
    id: "sequencing",
    activity_type: "sequencing",
    interest_tag: null,
    title_np: "क्रम मिलाउने",
    description_np: "चित्रहरू सही क्रममा राख्नुहोस्",
    sort_order: 3,
  },
];

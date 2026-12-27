# Writing and lesson content

## Phrases

Reuse these so instructions stay the same across activities.

| Nepali | English | When |
| --- | --- | --- |
| आउनुहोस्, सिकौँ! | Let's learn! | Starting |
| एकदम राम्रो! | Well done! | Correct |
| फेरि कोसिस गरौँ | Let's try again | Not matched yet |
| बिस्तारै गर्न सक्नुहुन्छ | Take your time | Reassurance |
| गन्ती गरौँ | Let's count | Counting |
| उस्तै चित्र कुन हो? | Which picture is the same? | Matching |
| आराम गरौँ | Take a break | Leaving |
| सानो मद्दत हेर्नुहोस् | Show a hint | Hints |

Address the child as तपाईं. Prefer everyday words to formal or Sanskrit-heavy ones. Write Nepali first instead of translating English sentence shapes. The tone is casual with a touch of formal: polite verbs (-नुहोस्), but the words a family says at home, and no slang.

| Avoid | Write |
| --- | --- |
| विश्राम | आराम |
| विद्यालय, गृहकार्य | स्कुल, होमवर्क |
| शौचालय | ट्वाइलेट |
| प्रयास | कोसिस |
| सङ्केत | सानो मद्दत |
| म घर जान चाहन्छु | मलाई घर जानु छ |
| पृष्ठ, प्रतिलिपि, सारांश | पेज, कपी, छोटो जानकारी |

| Avoid | Write |
| --- | --- |
| Wrong! / गलत! | Let's try again / फेरि कोसिस गरौँ |
| Hurry up and finish | You can take your time |
| This one is easy | (leave it out) |
| You lost your streak | (say nothing) |
| Your child is weak at counting | Counting: 3 to practise again |

## Adding lessons

| Activity | File | Needs |
| --- | --- | --- |
| Matching | `src/data/matching.json` | `theme`, `levels`, `image`, `correct`, 2-4 `options` including the correct one |
| Counting | `src/data/counting.json` | `theme`, `level`, `image`, `target` from 1 to 10 |
| Patterns | `src/data/patterns.json` | `theme`, `level`, `sequence` shown, `correct`, 2-4 `options`. The shown pictures must allow only one answer |
| Shadows | `src/data/shadows.json` | `theme`, `levels`, `image`, 2-4 `options` whose outlines are clearly different |
| Sequencing | `src/data/sequencing.json` | `prompt`, `steps` with `image` and `label`, `levels`, optional `note` |

Matching, counting, pattern and shadow pictures also need a description in `src/data/pictures.ts`. All text needs `ne` and `en`.

| Level | Matching | Counting | Sequencing | Patterns | Shadows |
| --- | --- | --- | --- | --- | --- |
| 1 | the correct picture and one other (picked by the app) | up to 3 | 3 steps | two pictures in turn | 2 options |
| 2 | all four options | up to 7 | 4 steps | three-place repeat | 3 options |
| 3 | new pictures | up to 10 | 5 or 6 steps | longer rows | 4 options |

In sequencing, `levels` lists which steps each level uses, counting from 0: `"1": [0, 1, 4]`. A shortened sequence must still have only one sensible order.

- Order questions from easiest to hardest, and introduce one new thing at a time.
- Every activity with interest pictures should offer the same number of questions for each interest at every level. An interest is a preference; it says nothing about ability.
- One answer must be clearly right. Look at the actual pictures before writing data: file names say nothing, and two pictures can look alike at small size.
- For everyday routines, homes differ. If a reasonable family could do the steps in another order, add a `note` saying so.
- Use things familiar in Nepal. Avoid frightening, distressing or stereotyped images, including stereotypes of autistic people.
- A person must check generated content, in both languages, before it is added. Nothing is generated live for a child.

Talk cards, day cards and calm cards are in `src/data/cards.ts`, with pictures in `public/images/cards`. Add the ARASAAC number of a new picture to `SOURCES.txt` there.

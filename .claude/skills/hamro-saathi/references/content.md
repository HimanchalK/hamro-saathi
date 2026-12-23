# Writing and lesson content

## Phrases

Reuse these so instructions stay the same across activities.

| Nepali | English | When |
| --- | --- | --- |
| आउनुहोस्, सिकौँ! | Let's learn! | Starting |
| एकदम राम्रो! | Well done! | Correct |
| फेरि प्रयास गरौँ | Let's try again | Not matched yet |
| बिस्तारै गर्न सक्नुहुन्छ | Take your time | Reassurance |
| गन्ती गरौँ | Let's count | Counting |
| उस्तै चित्र कुन हो? | Which picture is the same? | Matching |
| विश्राम लिऊँ | Take a break | Leaving |
| सङ्केत हेर्नुहोस् | Show a hint | Hints |

Address the child as तपाईं. Prefer everyday words to formal or Sanskrit-heavy ones. Write Nepali first instead of translating English sentence shapes.

| Avoid | Write |
| --- | --- |
| Wrong! / गलत! | Let's try again / फेरि प्रयास गरौँ |
| Hurry up and finish | You can take your time |
| This one is easy | (leave it out) |
| You lost your streak | (say nothing) |
| Your child is weak at counting | Counting: 3 to practise again |

## Adding lessons

| Activity | File | Needs |
| --- | --- | --- |
| Matching | `src/data/matching.json` | `theme`, `levels`, `image`, `correct`, 2-4 `options` including the correct one |
| Counting | `src/data/counting.json` | `theme`, `level`, `image`, `target` from 1 to 10 |
| Sequencing | `src/data/sequencing.json` | `prompt`, `steps` with `image` and `label`, `levels`, optional `note` |

Matching and counting pictures also need a description in `src/data/pictures.ts`. All text needs `ne` and `en`.

| Level | Matching | Counting | Sequencing |
| --- | --- | --- | --- |
| 1 | the correct picture and one other (picked by the app) | up to 3 | 3 steps |
| 2 | all four options | up to 7 | 4 steps |
| 3 | new pictures | up to 10 | 5 or 6 steps |

In sequencing, `levels` lists which steps each level uses, counting from 0: `"1": [0, 1, 4]`. A shortened sequence must still have only one sensible order.

- Order questions from easiest to hardest, and introduce one new thing at a time.
- Matching and counting should offer the same number of questions for each interest at every level. An interest is a preference; it says nothing about ability.
- One answer must be clearly right. Look at the actual pictures before writing data: file names say nothing, and two pictures can look alike at small size.
- For everyday routines, homes differ. If a reasonable family could do the steps in another order, add a `note` saying so.
- Use things familiar in Nepal. Avoid frightening, distressing or stereotyped images, including stereotypes of autistic people.
- A person must check generated content, in both languages, before it is added. Nothing is generated live for a child.

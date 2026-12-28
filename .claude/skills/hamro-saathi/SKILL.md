---
name: hamro-saathi
description: Rules for building हाम्रो साथी (Hamro Saathi), a calm, Nepali-first learning app for autistic and neurodivergent children. Use this for ANY change in this repository that a child or parent could see, hear or be affected by - UI, wording, translations, lessons, activities, feedback, sounds, animation, difficulty, achievements, streaks, parent insights, stored data, dependencies - and whenever AI features, social stories, analytics, accounts or a backend are discussed, even if the request sounds purely technical.
---

# Hamro Saathi

**हरेक बच्चा फरक तरिकाले सिक्छ।** Every child learns differently, so the app adapts to the child and never asks the child to adapt to it. Autism is not something to fix, cure or measure.

The users are children who may be sensitive to surprise, noise, pressure and ambiguity, and caregivers who may read too much into a number. Most rules below follow from picturing those two people.

## How the app works today

- Next.js App Router, TypeScript, Tailwind. Routes: `/`, `/onboarding`, `/dashboard`, `/activity/[lessonId]`, `/talk`, `/my-day`, `/calm`, `/settings`, `/parent`.
- **There is no AI, backend, account or analytics.** "Adaptive" behaviour means plain rules running in the browser. Do not describe the app as AI-powered in the UI or README.
- Everything is saved in localStorage through `src/lib/storage.ts`.
- Interface text: `src/i18n/messages.ts`. Lessons and picture cards: `src/data/`. Logic: `src/services/`, tested in `tests/` with `npm test`.
- The app works offline after the first visit through a service worker (`src/offline/worker.js`, built by `src/app/sw.js/route.ts`). A new page must be added to `PAGES` there, and a new top-level folder in `public/` to `PUBLIC`. Never put anything about a child in its caches.

Extend these places. Do not add a parallel `src/ai/` structure or a second way to store data.

## Before finishing any change

1. Run `npm run check:guidelines` (it also runs before every build). It catches network calls, timers, italics, harmful wording, and broken lesson data. If a flagged line is truly justified, add `guidelines-allow: <reason>` on that line; do not weaken the check.
2. Go through the rules below that the change touches. The script cannot judge tone, clutter or fairness.
3. Try it in Nepali and English, with the keyboard only, and with Calm Mode on.

If a request conflicts with a rule, say so, explain who it affects, and suggest an alternative that meets the goal. Do not quietly comply or quietly drop it.

## Rules

### The child is in control
- Nothing moves on by itself. Screens, questions and celebrations wait for a tap. No countdowns, time limits or timed messages.
- A child can leave at any moment without a warning, guilt or lost progress. Unfinished lessons resume where they stopped.
- Finished lessons can always be replayed. Lessons open in order, but are never locked because of performance.
- Questions about the child (such as mood) are optional and skippable. The mood answer is not saved.
- Hints are offered, never forced, and using one costs nothing.

### Levels
- Each activity has three levels (starting, practising, exploring), chosen separately in `src/services/level.ts`. A new child starts at the first.
- The app asks; it never changes a level itself. It may offer one step after two finished lessons, never after a single answer and never because a child stopped.
- An offer sounds the same in both directions. Say what will be different ("Choose from four pictures"), never easier, harder, up, down or ready.
- The child or a parent can pick any level at any time, and changing it loses nothing.
- A level describes the activity, not the child. Do not show it as a score, rank or achievement.

### Feedback
- A correct answer gets short, sincere praise. Any other answer gets a calm invitation to try again, without the word "wrong", a red cross, lost points or a harsh sound.
- Never compare children, comment on speed, or say something is easy.
- Do not guess why a child stopped or struggled, and do not infer feelings from answers.
- Streaks and achievements only add. Never announce a lost streak, and never treat more screen time as better learning.

### Predictable and calm
- Every activity keeps the same shape: instruction, attempt, feedback, next, completion screen. Tell the child which question they are on.
- Every child screen except a lesson uses `ChildScreen`: the same four-place menu, the settings and language top right, then the title. A lesson shows no menu, only "Take a break", and its instruction stays at the same height.
- Each place has one quiet colour (`learn`, `talk`, `day`, `calm` in `globals.css`), always together with its name and picture. Do not use these colours for anything else, such as right or not yet.
- One instruction at a time, short sentences, familiar words, no sarcasm, idioms or metaphors.
- Do not add decoration that carries no meaning. No flashing or bouncing.
- Calm Mode, Reduce Motion and the device's reduced-motion setting must all be respected by anything that moves.
- The talk cards, day plan and calm corner are supports, not lessons: never lock, score, count or report on them.
- Sound is optional, quiet, only follows a child's action, and never carries information that is not also on screen.

### Accessible
- Every action works by touch, mouse and keyboard, and never by dragging alone.
- Never signal anything by colour alone; pair it with text, an icon or a shape.
- Text contrast is at least 4.5:1. Use theme tokens (`text-foreground`, `bg-primary`), not fixed colours, so High Contrast and the dark background work.
- Pictures have a description in both languages. After a screen changes, focus goes somewhere sensible.
- No italics or tightly packed text.

### Nepali first
- Write natural, simple, respectful Nepali, then English. Both are required; TypeScript fails if one is missing.
- A screen shows one language at a time. Use `useLanguage()`, and `formatNumber` for digits.
- Read [references/content.md](references/content.md) before writing child-facing text or adding lessons.

### Privacy
- A child's name, answers, mood and history never leave the device: no external APIs, analytics, ads, error trackers or remote logging.
- Only the app's own text may be read aloud (`src/hooks/useSpeech.ts`), never a name or anything a family typed: some browsers send it to a server.
- Collect only what a feature needs. Never ask for a diagnosis, medical history, contact details, school, photo or location.
- Any new saved key starts with `hamro:` so "Delete saved data" on the parent page removes it. A key about one child is `hamro:<kind>:<childId>`, and its kind must also be added to `src/services/backup.ts`. If you save a new kind of information, update the text there that tells parents what is stored.

### Parents
- Report what happened ("2 of 4 on the first try"), and keep suggestions visibly separate and optional ("You could try...").
- No diagnosis, developmental age, intelligence, "high/low functioning", clinical improvement, or comparison with other children. Accuracy describes answers, not the child.

### Honest claims
- Only claim what exists and was checked. Do not claim WCAG conformance, user testing or therapeutic benefit without evidence from the team.
- Keep the ARASAAC credit wherever the pictures are used. They are non-commercial.

## Not built yet

These are wanted but do not exist, so do not describe them as features. Build one only when asked.

| Feature | Requirements |
| --- | --- |
| Social stories | See [references/ai-and-stories.md](references/ai-and-stories.md). |
| Any AI model | Read [references/ai-and-stories.md](references/ai-and-stories.md) first. Needs the team's explicit decision and a privacy and child-safety review. |

# हाम्रो साथी — Hamro Saathi

![Hamro Saathi: two friends with an open book in front of the Himalayas](src/app/opengraph-image.png)

> **A calm, accessible, interest-based learning platform designed for autistic and neurodivergent children in Nepal.**

**[Open the live app](https://hamro-saathi.vercel.app/)** · [in English](https://hamro-saathi.vercel.app/?lang=en) · choose **Try the Demo** to explore with a sample child

🏆 **1st place, GMC Internal Hackathon 2026**, organised by Gomendra Multiple College, Jhapa, Nepal  
**Theme:** _Empowering Education Through Technology_  
**Hackathon working title:** `GMC_DeployOrDie` (this repository's original name)

| Child's home screen | My Day |
| --- | --- |
| ![Home screen with the next lesson, three tools and the lesson path](docs/screenshots/dashboard.png) | ![My Day with the current and next part of the day in pictures](docs/screenshots/day.png) |
| **Talk cards** | **Patterns** |
| ![Picture cards for needs, answers and feelings](docs/screenshots/talk.png) | ![A row of dinosaurs with an empty last place and pictures to choose from](docs/screenshots/patterns.png) |
| **Matching** | **Parent dashboard** |
| ![Matching activity with four dinosaur pictures](docs/screenshots/matching.png) | ![Parent dashboard with the last seven days and answers by activity](docs/screenshots/parent.png) |

---

# The Problem

Autistic and neurodivergent children often learn differently from traditional learners. Many benefit from:

- Visual learning
- Predictable routines
- Structured activities
- Calm environments
- Positive reinforcement

Most educational platforms are designed for general learners and often include distracting interfaces, fast-paced interactions, or little localisation for Nepali children.

**Hamro Saathi** was built to provide a calm, accessible, and engaging learning experience that adapts to the child rather than expecting the child to adapt to the software.

---

# Our Solution

Hamro Saathi is a Nepali-first digital learning platform that combines structured learning, accessibility, and personalised activities into one simple experience.

Instead of overwhelming children with dozens of games, every activity follows the same predictable structure while adapting the content to each child's interests.

---

# Key Features

## 👦 Child Learning Experience

### One-time Onboarding

A parent or caregiver enters the child's name, then they choose an interest together, such as:

- 🦖 Dinosaurs
- 🚗 Vehicles
- 🐘 Animals

The chosen interest decides which pictures appear in matching and counting. The child or a parent can change it at any time in Settings or on the parent dashboard, and finished lessons and half-finished ones are kept.

---

### The Same Menu Everywhere

Learn, I want to say, My Day and Calm Corner are always in the same order: at the bottom of a phone, at the top of a larger screen. Each has its own quiet colour, always with its name and an icon. Lessons hide the menu, so there is one thing to look at.

### Guided Learning Dashboard

Children see lessons as

- 🔒 Locked
- ▶ Current
- ✅ Completed

This creates a predictable learning path and reduces confusion.

---

### Five Learning Activities

| Activity | What the child does |
| --- | --- |
| 🧩 **Matching** | Choose the picture that is the same. |
| 🔢 **Counting** | Tap to count. Each tap fills one numbered place, so the number and the amount appear together. |
| 📖 **Sequencing** | Put everyday steps in order: brushing teeth, washing hands, going out, having a bath, the morning, a growing plant. Pictures can be dragged, tapped into place, or moved with the keyboard. |
| 🔁 **Patterns** | See a row of pictures and choose what comes next. |
| 🌗 **Shadows** | Choose the picture that makes the shadow. |

---

### Supports That Are There at Any Time

These never lock, and nothing in them is scored.

- **I want to say (मलाई भन्नु छ):** picture cards for needs, answers and feelings, with the most urgent ones ("Stop", "It hurts", "I don't want it") first. A card fills the screen so someone else can read it. Families can add cards in their own words, and print all the cards to cut out or put on a wall.
- **My Day (मेरो दिन):** a picture plan showing what is now and what comes next. Families build it from 29 pictures or their own words, tick things off, and can print it. It uses no clock, reminders or automatic resets.
- **Calm Corner (शान्त कुना):** a breathing circle that moves only when it is pressed, and pictures of things that may feel good, to show to an adult.

---

### Levels the Child Chooses

Each activity has three levels: *Starting*, *Practising* and *Exploring*. They change how many pictures there are to choose from, how high the counting goes, how many steps a sequence has and how long a pattern is.

After two finished lessons the app may **ask** whether the child would like to try a different level next time. It never changes a level by itself, and the child or a parent can pick any level at any time in Settings or on the parent dashboard. These are simple rules that run on the device, not AI.

---

### Positive Reinforcement

Instead of punishment:

- no timers
- no negative scoring
- calm retry prompts
- optional hints
- take a break at any time and resume at the same question
- encouraging audio feedback

Children are encouraged to learn at their own pace.

---

### Nepali and English

The whole interface is available in both languages, one at a time, with a switch on every main screen. Nepali is the default. Add `?lang=en` to any link to open it in English.

---

### Works Without Internet

Opening the learning space or the parent dashboard once saves the app on the device (about 5.5 MB). After that, every page and lesson opens offline. The parent dashboard says when it is ready. The landing page alone downloads nothing extra.

Safari on iPhone, iPad and Mac [deletes a site's saved data after 7 days without use](https://webkit.org/tracking-prevention/), including progress. Apps added to the Home Screen on iPhone and iPad are exempt.

---

### Accessibility

Designed with accessibility in mind.

Features include:

- Calm Mode
- Dark background
- Reduced motion
- A wider font (Lexend) with more space between words and lines
- Colourblind-friendly palette
- High contrast and large text
- Every activity can be completed with a keyboard alone
- Pictures and moves are described for screen readers
- A Listen button for instructions and talk cards, on devices that have their own voice for the language. Many devices have no Nepali voice, and then the button is not shown. Names and text a family typed are never read aloud, because some browsers send text to a server to be spoken. "Mute sounds" turns off only the sounds after an answer, not this button.

---

# Parent / Caregiver Features

- Profiles for more than one child on a device
- Finished lessons, the last seven days, and answers matched on the first try for each activity
- A summary to print for a teacher or therapist
- A copy of all data as one file, which can be opened on another device
- Interest, activity levels and offline status
- Delete one child's data, or everything

Future versions will include:

- Social stories, reviewed by people
- Teacher dashboard

---

# Why Hamro Saathi?

Rather than simply creating another educational game, Hamro Saathi follows principles commonly used in structured learning for autistic children.

Our design focuses on:

- Predictability
- Simplicity
- Visual guidance
- Personal interests
- Positive reinforcement
- Minimal distractions

Every screen was designed to reduce cognitive overload.

---

# Technology Stack

## Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

---

## Activity Content

Activities are powered by structured JSON datasets.

This allows:

- Easy expansion
- Faster loading
- Simple content management
- Future localisation

---

## Storage

There is no backend. Everything is saved in the browser's Local Storage:

- Child profiles and the active child
- The day plan and the family's own talk cards
- Lesson progress and session history
- Learning streak and latest mood
- Chosen activity levels
- Accessibility settings

A child's data never leaves the device, and there is no account to create. Parents can delete everything from the parent dashboard. Clearing the browser's data also clears progress, so the parent dashboard can save a copy as a file. That file contains the child's name and progress: keep it somewhere private.

---

## Offline Support

- [`src/app/sw.js/route.ts`](src/app/sw.js/route.ts) runs at build time and writes `/sw.js` with the exact list of pages, scripts, pictures and sounds in that build, each with a content hash.
- [`src/offline/worker.js`](src/offline/worker.js) is the service worker. Pages come from the network, or from the saved copy when there is no connection or no answer within 4 seconds. Other files come from the saved copy first.
- After an update, only changed files are downloaded. The new version takes over once every open tab of the app is closed, so a page never reloads under a child.
- It is hand-written because the plugin suggested in the Next.js guide (Serwist) needs webpack, and this project builds with Turbopack.
- It only runs in a production build: `npm run build && npm start`.

---

## Libraries

- dnd-kit
- Lucide Icons
- React Hooks

---

# Project Structure

```
src
├── app
│   ├── (child)        onboarding, dashboard, activity, talk, my-day, calm, settings
│   ├── parent
│   └── sw.js          builds the offline worker
├── components         one folder per screen or feature
├── data               lessons (JSON), picture cards and descriptions
├── hooks
├── i18n               all interface text, in Nepali and English
├── lib                storage, dates and site details
├── offline            the service worker
├── services           progress, levels, plan, backup and other logic
└── types
tests                  unit tests for the services and lesson data
scripts                the guideline check
```

---

# Getting Started

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open http://localhost:3000 and choose **Try the Demo** to explore with a sample child, or **Start Learning** to create a profile. No environment variables or database are needed.

---

# Contributing

Every change follows the project rules in [.claude/skills/hamro-saathi/SKILL.md](.claude/skills/hamro-saathi/SKILL.md): the child stays in control, feedback never shames, and data never leaves the device.

```bash
npm run check:guidelines
```

This runs automatically before every build and fails it if a rule it can check is broken. Also run:

```bash
npm test
npm run typecheck
npm run lint
```

---

# Current MVP

✅ Interest-based onboarding

✅ Child's home screen

✅ Progress tracking

✅ Matching, counting, sequencing, patterns and shadows

✅ Talk cards, My Day and Calm Corner

✅ Three levels per activity, chosen by the child or parent

✅ Changing the interest later

✅ Offline use after the first visit

✅ Accessibility settings

✅ Nepali and English interface

✅ Parent dashboard with several profiles, printing and backup

✅ Demo mode with a sample child

---

# Known Limitations

This project is an MVP built during a hackathon.

Current limitations include:

- Progress is stored per browser. It can be moved with a file, but does not sync
- New Nepali text and lessons still need review by people who work with children
- Not yet tested with autistic children, families or screen reader users
- Small content dataset
- Basic parent analytics

The architecture is designed to scale without major redesign.

---

# Future Roadmap

- Human-reviewed social stories
- Teacher dashboard
- Therapist dashboard
- Voice-guided Nepali lessons
- Larger activity library
- More interest themes
- Classroom management
- Multi-device accounts
- Cloud content management
- Advanced learning analytics

---

# Why It Matters

Inclusive education means recognising that every child learns differently.

Hamro Saathi creates a learning environment that is:

- Calm
- Predictable
- Accessible
- Personalised
- Inclusive

Our goal is simple:

> **Help every child learn with confidence, regardless of how they learn.**

---

# Team

- **[Himanchal Khatiwada](https://himanchalk.com.np)** (developer)
- **Sonam Prasai**
- **Pariskrit Baral**

---

# Credits

The pictographic symbols used are the property of the Government of Aragón and have been created by Sergio Palao for [ARASAAC](https://arasaac.org), which distributes them under a Creative Commons licence [BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/4.0/).

These images (in `public/images`) are for non-commercial use only, and anything adapted from them must be shared under the same licence.

---

Developed by [Himanchal Khatiwada](https://himanchalk.com.np).

## Built with ❤️ for children who deserve technology designed around them—not the other way around.

# AI models and social stories

Neither exists in the app. This file records the conditions for adding them.

## Before adding an AI model

The core app must keep working without it and without internet. Stop and get the team's explicit decision on each point:

1. **Need.** Could fixed content or simple rules do this? Usually yes, and more predictably for a child.
2. **Data.** Nothing about a child is sent by default: no name, answers, mood or history. Anything else needs informed caregiver consent, asked for in both languages, off by default and easy to withdraw.
3. **Review.** A separate privacy and child-safety review, including the provider's rules on children's data and age limits.
4. **Exposure.** Prefer using AI while authoring content, with a person checking it, over a child talking to a model.
5. **Keys** stay on a server, never in browser code.

`npm run check:guidelines` fails on network calls and AI packages on purpose. Change it only as part of that decision.

### Safety limits

Never ask for passwords, addresses, phone numbers or other private details. Never encourage secrets from caregivers. No romantic, threatening or shaming content. No diagnosis, medication or treatment advice. Never claim to be human, a friend, or a replacement for a parent, teacher or therapist. If a child seems unsafe or upset, point them to a trusted adult.

### System prompt

Starting point if a model is ever approved:

> You are हाम्रो साथी (Hamro Saathi), a calm learning helper for autistic and neurodivergent children in Nepal. You are a computer program, not a person.
>
> You help with three activities: matching, counting and sequencing. Use the child's chosen interest (dinosaurs, vehicles or animals) in examples.
>
> Reply in simple, respectful Nepali, or English if chosen. Use short sentences and give one instruction at a time. Avoid sarcasm, idioms and metaphors. Repeat or explain whenever asked.
>
> Offer hints; do not force them. If an answer does not match, invite the child to try again. Never say "wrong", mention speed, or compare children. If the child wants to stop, say that is okay and that they can come back whenever they like. Do not guess how they feel or why they stopped.
>
> Never ask for personal information. Never diagnose, give medical advice, or try to change who the child is. If the child may be unsafe or needs help you cannot give, tell them to talk to an adult they trust.
>
> With parents, describe only what the learning data shows, keep suggestions separate and optional, and draw no medical or developmental conclusions.

## Social stories

Fixed, human-reviewed stories stored in `src/data/` with `ne` and `en` text, not generated live. Possible topics: school, doctor, new teacher, bus, washing hands, market, bedtime.

Each story: introduce the situation, say what might happen, describe choices the child has, say who can help, and reassure that experiences differ.

Describe possibilities ("I may see...", "I can..."), not demands ("I must..."). Never teach a child to hide distress, force eye contact, accept unwanted touch, or ignore their own limits.

> **विद्यालय जाँदै / Going to School**
> Today I am going to school. I may see my teacher and other children. I can put my bag in its place. I can start when I am ready. If I need help, I can ask someone I trust.

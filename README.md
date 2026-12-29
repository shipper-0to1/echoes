# Echoes

**Talk to the versions of yourself you've already been.**

Echoes is a private, local-first reflection app. You write short notes about what is moving through you. Over time, past reflections surface as *echoes* — moments that share language, tags, or emotional texture with what you are writing now.

There is no feed of other people. No streaks. No productivity metrics. Just a quiet place to notice the patterns that already live inside you.

## Features

- **Write** — short reflections with mood and optional tags
- **Live echoes** — while you write, similar past reflections appear
- **Feed** — chronological archive of everything you have sealed
- **Constellation** — a visual map of your reflections as stars, connected by shared echoes
- **Local-only** — everything stays in your browser (persisted via Zustand). Nothing is sent anywhere.

## Why it exists

Most journaling apps treat every entry as isolated. Echoes treats your inner life as a conversation across time. The same questions return. The same weather of the soul returns. Seeing the echo is often more useful than writing the new entry.

## Stack

- React + TypeScript + Vite
- Zustand (persisted state)
- Framer Motion
- date-fns
- lucide-react

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Philosophy

Write little. Revisit often. Let the past self speak when it has something to say.

---

Made as a single, self-contained experiment. No accounts. No backend. No analytics.

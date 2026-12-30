# VaniGo

**Learn Sanskrit through the stories of the Ramayana.**

VaniGo is a story-led Sanskrit learning experience for English speakers. Learners progress through narrative units, meet the characters, build vocabulary, and practise beginner Sanskrit through short interactive lessons.

This repository is based on [Lingo by Sanidhya Kumar Verma](https://github.com/sanidhyy/duolingo-clone). The upstream project is distributed under the MIT License; the original copyright and license notice are retained in [LICENSE](./LICENSE).

## What's inside

- **A full course.** Six sections, 20 units and 120 lessons follow the Ramayana from Ayodhya to Rama's return, from beginner to lower intermediate Sanskrit.
- **Letters.** Nine lessons teach Devanagari by tracing, sound and vowel signs.
- **Many kinds of exercise.** Picture cards, word tiles, typing, matching, fill in the blank, conversations, listening, stories, a timed matching game, legendary levels and jump-ahead tests.
- **Animated characters.** 24 original SVG characters react to every answer.
- **Play as a guest.** No account is needed. Progress is kept for that browser and moves into an account when someone signs up.
- **Streaks, XP, daily quests and a weekly leaderboard.** There are no hearts and nothing to buy.

The sentences are original learning material, apart from one short quotation from Valmiki in the last unit. Have a qualified Sanskrit teacher review the content before a public launch.

## Tech stack

Next.js (App Router), React, TypeScript, Clerk, Neon Postgres, Drizzle ORM and Tailwind CSS.

## Getting started

You need Node.js 20 or newer, pnpm, a Clerk application and a Neon database.

```sh
pnpm install
cp .env.example .env.local   # then fill in your own keys
pnpm db:push                 # creates the four vg_* tables
pnpm dev
```

`db:push` only manages tables whose names start with `vg_`. The course needs no database seed.

## Editing the course

Lessons are plain text files in `content/course`. After changing one, run `pnpm course:build`, which checks the files and writes `content/course.json`. The line types are explained in [content/course/README.md](./content/course/README.md).

## Audio

- `public/sfx` holds the sound effects.
- `public/voice` holds recorded Sanskrit, listed in `content/voice.json`. Lines with no recording use the device's Hindi or Sanskrit voice if it has one. Listening exercises only use recorded lines.
- To record more lines, run `pnpm voices:script` for the list and follow [scripts/voices/PROMPT.md](./scripts/voices/PROMPT.md).
- Voices and four of the sound effects were made with [ElevenLabs](https://elevenlabs.io). Its free plan requires attribution and does not allow commercial use.

## License and attribution

This project retains the upstream MIT License. See [LICENSE](./LICENSE) for the full text and original copyright notice.

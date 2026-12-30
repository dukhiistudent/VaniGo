# VaniGo

**Learn Sanskrit through the stories of the Ramayana.**

VaniGo is a story-led Sanskrit learning experience for English speakers. Learners progress through narrative units, meet the characters, build vocabulary, and practise beginner Sanskrit through short interactive lessons.

This repository is based on [Lingo by Sanidhya Kumar Verma](https://github.com/sanidhyy/duolingo-clone). The upstream project is distributed under the MIT License; the original copyright and license notice are retained in [LICENSE](./LICENSE).

## Product direction

- **Story-first progression:** move through Ramayana-inspired learning arcs instead of generic language units.
- **Sanskrit for beginners:** introduce Devanagari, vocabulary, pronouns, verbs, and simple sentences in a deliberate sequence.
- **Contextual practice:** use character names, places, and original beginner sentences to give vocabulary a memorable context.
- **Gamified learning:** reuse the inherited points, hearts, quests, and lesson-completion foundation while VaniGo-specific progression is developed.

The first curriculum seed contains three starter units, nine lessons, and short recognition/meaning exercises. The examples are original beginner-learning sentences, not quotations from a specific edition or translation of the Ramayana. Have a qualified Sanskrit editor review the content before a public launch.

## Tech stack

- Next.js App Router, React, and TypeScript
- Clerk authentication
- PostgreSQL on Neon
- Drizzle ORM
- Tailwind CSS and Radix UI
- Existing lesson, points, hearts, quest, and leaderboard foundation

## Getting started

### Requirements

- Node.js supported by the installed Next.js version
- pnpm
- A Clerk application
- A PostgreSQL database (Neon is used by default)

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and add your Clerk keys and PostgreSQL connection string.

At minimum, configure:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
DATABASE_URL=your_postgres_connection_string
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Stripe keys are only needed when enabling subscription checkout and webhooks. Configure admin IDs if you intend to use the admin curriculum editor.

### 3. Apply the database schema

```bash
pnpm run db:push
```

### 4. Seed the VaniGo curriculum

```bash
pnpm run db:seed:vanigo
```

The seed is additive and safe to re-run. It creates missing VaniGo course records and skips records already present. It does **not** delete courses, users, subscriptions, or learning progress. Do not run an old destructive seed against a database containing real user data.

### 5. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Current implementation status

- VaniGo branding and Sanskrit course identity
- Starter Ramayana learning path
- Safe, repeatable curriculum seed
- Inherited multiple-choice lesson flow
- Inherited points, hearts, quests, and leaderboard

The upstream baseline does not include a persistent daily-streak or daily-goal model. Those features must be integrated from the existing VaniGo implementation before treating them as preserved production functionality. The exercise engine also currently supports the upstream `SELECT` and `ASSIST` formats; writing, speaking, matching, and richer grammar exercises are follow-up work.

## License and attribution

This project retains the upstream MIT License. See [LICENSE](./LICENSE) for the full text and original copyright notice.

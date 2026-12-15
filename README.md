# Slambook

A Philippine-first social network inspired by the classic Filipino slam book tradition.

## Features

- **Slam Page** — Collaborative digital scrapbook on every profile
- Feed, Messaging, Groups
- Taglish-native experience
- Designed for mobile-first Filipino users
- Local payment readiness (GCash / Maya)

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Database**: PostgreSQL + Prisma
- **Auth**: NextAuth.js (planned)
- **Monorepo**: pnpm workspaces

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env
# Add your DATABASE_URL

# Generate Prisma client
pnpm db:generate

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
slambook/
├── apps/web/          # Next.js application
├── packages/
│   ├── database/      # Prisma schema
│   └── types/         # Shared TypeScript types
└── docs/              # Design documentation
```

## License

Private / TBD

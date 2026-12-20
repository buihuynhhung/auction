<div align="center">

# 🔨 Auction Marketplace

**A full-stack auction platform where anyone can browse, registered users bid within scheduled time windows, and approved sellers can list their own items.**

English · [Tiếng Việt](./README.vi.md)

[![CI](https://github.com/buihuynhhung/auction/actions/workflows/ci.yml/badge.svg)](https://github.com/buihuynhhung/auction/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Demo accounts](#demo-accounts)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [How an auction works](#how-an-auction-works)
- [Closing expired auctions](#closing-expired-auctions)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## Overview

Auction Marketplace started as an internal tool for auctioning company equipment and grew into a general-purpose marketplace. Visitors explore listings without signing in, members place bids that are validated safely inside a database transaction, and administrators stay in control of who is allowed to sell.

The user interface is in Vietnamese and ships with light and dark themes.

## Features

### 👀 For visitors
- Browse the home page, the auction list and each auction's detail page without an account.
- See photos, item condition, current price, time remaining and the full bid history.

### 💸 For bidders
- Register and sign in with a secure session cookie (JWT signed with `jose`, passwords hashed with `bcryptjs`).
- Place bids on active auctions. Each bid is checked against the current highest bid and the minimum increment inside a database transaction, so concurrent bids cannot break the rules.
- Winners are chosen by the highest bid, and ties go to whoever bid first.

### 🏷️ For sellers
- Create products with multiple images, a starting price, a minimum increment and an auction time window.
- Selling rights are granted manually by an admin (`sellerPlanActive`), which keeps spam out and listings trustworthy.

### 🛡️ For administrators
- Dashboard to manage users, items and auctions.
- Change user roles, enable or disable seller rights, and delete users.
- Issue a temporary password when someone forgets theirs. The user must change it on the next sign-in.
- Soft-delete items: an item is archived and its unfinished auctions are cancelled, while bids and auction history are kept.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, CSS variables, `lucide-react` icons |
| Database | PostgreSQL 16 via Prisma ORM |
| Authentication | JWT session cookie (`jose`), `bcryptjs` |
| File uploads | Local filesystem under `public/uploads/items` |
| Tests | Node.js built-in test runner with `tsx` |
| Local infrastructure | Docker Compose |

## Getting started

### Prerequisites

- Node.js 20 or later
- Docker Desktop (or any PostgreSQL 16 instance)

### 1. Clone and install

```bash
git clone https://github.com/buihuynhhung/auction.git
cd auction
npm install
```

> On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is blocked.

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in the secrets:

```bash
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. The default matches `docker-compose.yml`. |
| `AUTH_SECRET` | Long random string used to sign session tokens. |
| `INTERNAL_API_SECRET` | Bearer token for the internal auction-closing API. |

### 3. Start the database

```bash
docker compose up -d
```

### 4. Run migrations and seed demo data

```bash
npm run db:migrate
npm run db:seed
```

### 5. Start the app

```bash
npm run dev
```

Open **http://localhost:3001** in your browser.

## Demo accounts

The seed script creates an admin, several employees, sample items, auctions and bids. Every account uses the password `Password123!`.

| Role | Email |
| --- | --- |
| Admin | `admin@company.local` |
| Member | `alice@company.local`, `bob@company.local`, `carol@company.local`, and more |

> These credentials are for local development only. Never use the seed data in production.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3001 |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests in `src/**/*.test.ts` |
| `npm run db:migrate` | Apply Prisma migrations in development |
| `npm run db:seed` | Load demo users, items, auctions and bids |
| `npm run db:studio` | Open Prisma Studio to browse the database |
| `npm run auctions:close-expired` | Close every auction whose end time has passed |

## Project structure

```text
auction/
|-- prisma/              # Schema, migrations and seed script
|-- public/uploads/      # Uploaded item images (public/uploads/items/<itemId>)
|-- scripts/             # Maintenance scripts (e.g. close expired auctions)
|-- docs/                # Architecture, project map and test matrix
|-- middleware.ts        # Route protection for /admin and /seller
`-- src/
    |-- app/             # Pages and API route handlers (App Router)
    |   |-- auctions/    # Public auction list and detail pages
    |   |-- seller/      # Seller workspace
    |   |-- admin/       # Admin dashboard
    |   `-- api/         # auth, auctions, seller, admin and internal APIs
    |-- components/      # App shell, UI primitives, theme toggle
    `-- lib/             # Business logic: bids, auction closing, sessions, images
```

## How an auction works

```text
DRAFT --> SCHEDULED --> ACTIVE --> CLOSED
               |           |
               +-----------+--> CANCELLED (item archived by an admin)
```

1. A seller (or admin) creates an item and an auction with a start price, a minimum increment and a time window.
2. While the auction is `ACTIVE` and within its window, signed-in users place bids.
3. Every bid must beat the current highest bid by at least the minimum increment. This is enforced inside a transaction.
4. When the end time passes, the auction is closed and the highest bid wins. Ties go to the earliest bid.

## Closing expired auctions

Expired auctions are closed explicitly, so you can run the job however you like:

```bash
# One-off or from a cron job / Task Scheduler
npm run auctions:close-expired
```

Or call the internal API from a scheduler:

```bash
# macOS / Linux
curl -X POST http://localhost:3001/api/internal/close-expired-auctions \
  -H "Authorization: Bearer $INTERNAL_API_SECRET"
```

```powershell
# Windows PowerShell
Invoke-RestMethod -Method Post -Uri http://localhost:3001/api/internal/close-expired-auctions `
  -Headers @{ Authorization = "Bearer $env:INTERNAL_API_SECRET" }
```

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Project map](./docs/PROJECT_MAP.md)
- [Test matrix](./docs/TEST_MATRIX.md)
- [Agent instructions](./AGENTS.md)

## Contributing

Contributions are welcome! Read the [contributing guide](./CONTRIBUTING.md) before opening a pull request, and report security issues privately as described in [SECURITY.md](./SECURITY.md). Everyone taking part is expected to follow the [Code of Conduct](./CODE_OF_CONDUCT.md). See the [changelog](./CHANGELOG.md) for release history.

## License

Released under the [MIT License](./LICENSE).

---

<div align="center">

Built with Next.js, Prisma and PostgreSQL.

</div>

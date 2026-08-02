# ITS Course Tracking

A full-stack web application for **discovering and booking workshops and courses**. It presents a catalog of courses with their agendas, scheduled dates, assigned trainers, and available seats, and lets users reserve a spot in just a few clicks.

> **Status:** The core is implemented — Prisma schema, full CRUD API for all entities (courses, sessions, trainers, users, bookings) with seat-availability enforcement, and a React frontend with catalog, course detail, and booking flow. Authentication, admin UI, emails, and payments are still on the roadmap.

---

## Features

- **Course catalog** — Browse and search all available courses and workshops.
- **Course details** — View a full agenda, description, prerequisites, and learning outcomes for each course.
- **Scheduling** — Each course can have multiple scheduled sessions (dates), each with its own location (on-site / remote) and capacity.
- **Trainers** — Every session is linked to a trainer, with a profile and bio.
- **Booking** — Reserve a seat for a specific course date, with live seat availability.
- **User accounts** — Sign up, sign in, and view your booked courses.
- **Admin** — Create and manage courses, sessions, and trainers (planned).

---

## Tech Stack

**Frontend**

- [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for the dev server and build
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [TanStack Query](https://tanstack.com/query) for data fetching and caching

**Backend**

- [Node.js](https://nodejs.org/) with [Express](https://expressjs.com/) (or [Fastify](https://fastify.dev/))
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma](https://www.prisma.io/) ORM
- [SQLite](https://www.sqlite.org/) database (a single file, no server to install)

**Tooling**

- [pnpm](https://pnpm.io/) workspaces (monorepo)
- [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/)
- [Vitest](https://vitest.dev/) for testing

> The stack is a starting point — swap any layer for your preferred tools.

---

## Project Structure

```
its-course-tracking/
├── apps/
│   ├── web/          # React frontend
│   └── api/          # Node.js backend
├── packages/
│   └── shared/       # Shared types and utilities
├── package.json
└── README.md
```

---

## Data Model (overview)

| Entity      | Description                                                        |
| ----------- | ------------------------------------------------------------------ |
| **Course**  | A workshop/course template: title, description, agenda, level.     |
| **Session** | A scheduled instance of a course: start/end date, location, seats. |
| **Trainer** | Person delivering a session: name, bio, expertise.                 |
| **User**    | An account holder who browses and books.                           |
| **Booking** | Links a user to a session (a reserved seat).                       |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 9+

That is the complete list. The database is SQLite, so there is no database
server to install, configure or start.

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/jannkre/its-course-tracking.git
cd its-course-tracking

# 2. Install dependencies
pnpm install

# 3. Create and seed the database
pnpm db:setup

# 4. Start the dev servers (frontend + backend)
pnpm dev
```

The frontend runs on `http://localhost:5173` and the API on
`http://localhost:3000` by default.

No configuration file is required: every setting has a working development
default. Copy the bundled example env file and fill it in only when you want to
override a port, the JWT signing secret, or the API URL used by the frontend.

### Seeded accounts

`pnpm db:setup` creates two courses, three sessions and these logins:

| Account                    | Role    | Password               |
| -------------------------- | ------- | ---------------------- |
| `admin@its.example.com`    | ADMIN   | `admin-password-123`   |
| `anna.schmidt@example.com` | TRAINER | `trainer-password-123` |
| `ben.mueller@example.com`  | TRAINER | `trainer-password-123` |
| `demo@example.com`         | LEARNER | `demo-password-123`    |

---

## Working with the database

The whole database is the file `apps/api/prisma/dev.db`, created by
`pnpm db:setup` and ignored by git. Its location is configured in the
`datasource` block of `apps/api/prisma/schema.prisma`.

Delete that file (or run `pnpm db:reset`) whenever you want a clean slate: it
costs nothing to rebuild.

| Command          | Description                                            |
| ---------------- | ------------------------------------------------------ |
| `pnpm db:setup`  | Apply all migrations and seed. Safe to run repeatedly. |
| `pnpm db:reset`  | Drop the database, re-apply migrations, seed again.    |
| `pnpm db:studio` | Browse the data in Prisma Studio.                      |

After editing `schema.prisma`, create a migration with:

```bash
pnpm --filter @its/api db:migrate --name describe-your-change
```

---

## Available Scripts

| Command       | Description                                 |
| ------------- | ------------------------------------------- |
| `pnpm dev`    | Run the frontend and backend in watch mode. |
| `pnpm build`  | Build all apps for production.              |
| `pnpm test`   | Run the test suite.                         |
| `pnpm lint`   | Lint the codebase.                          |
| `pnpm format` | Format the codebase with Prettier.          |

---

## Roadmap

- [x] Course catalog and detail pages
- [x] Session scheduling (calendar view pending)
- [x] Booking flow with seat availability
- [ ] User authentication (frontend currently acts as the seeded demo user)
- [x] Trainer profiles (API; dedicated UI pending)
- [ ] Admin dashboard
- [ ] Email confirmations for bookings
- [ ] Payments integration

---

## Contributing

Contributions are welcome. Please open an issue to discuss significant changes before submitting a pull request.

## License

TBD.

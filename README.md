# Signup Website

Full-stack signup application built with React 19, Tailwind CSS v4, Node.js/Express, Prisma, and PostgreSQL 16.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, Tailwind CSS v4, React Router v7 |
| Backend | Node.js, Express 4, Zod, bcrypt |
| Database | PostgreSQL 16, Prisma ORM |
| Infrastructure | Docker Compose |

## Project Structure

```
.
├── client/                 # React 19 + Vite frontend
│   ├── src/
│   │   ├── components/     # SignupForm, FormField, PasswordStrength
│   │   ├── pages/          # Home, Signup, Success
│   │   └── lib/            # Zod validation schemas
│   ├── vite.config.js
│   └── .env.example
├── server/                 # Express API
│   ├── src/
│   │   ├── routes/         # POST /api/signup
│   │   └── lib/            # Zod validation (shared logic)
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── .env.example
└── docker-compose.yml
```

## Quick Start

### 1. Start PostgreSQL

```bash
docker compose up -d
```

### 2. Set up the server

```bash
cd server
cp .env.example .env
npm install
npm run db:generate   # generate Prisma client
npm run db:push       # push schema to database (or: npm run db:migrate)
npm run dev
```

The API will be available at `http://localhost:3001`.

### 3. Set up the client

In a new terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Environment Variables

### Server (`server/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `PORT` | `3001` | Express server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin |

### Client (`client/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `""` (uses Vite proxy) | API base URL |

## Database Migrations

```bash
cd server

# Create and apply a new migration
npm run db:migrate

# Push schema changes directly (development, no migration file)
npm run db:push

# Open Prisma Studio
npm run db:studio
```

## Seed the Database

```bash
cd server
npm run db:seed
```

Creates a demo user: `demo@example.com` / `Demo1234!`

## API

### `POST /api/signup`

**Request body**

```json
{
  "fullName": "Jane Smith",
  "email": "jane@example.com",
  "password": "SecurePass1",
  "confirmPassword": "SecurePass1",
  "dateOfBirth": "1995-06-15",
  "acceptTerms": true
}
```

**Success response** `201`

```json
{ "success": true, "userId": "<uuid>" }
```

**Validation error** `422`

```json
{ "success": false, "errors": { "email": "Please enter a valid email address" } }
```

**Duplicate email** `409`

```json
{ "success": false, "errors": { "email": "An account with this email already exists" } }
```

Rate limited to **5 requests per minute per IP**.

## Features

- React 19 `useActionState` for form submission — no `useState` + manual fetch boilerplate
- Client-side Zod validation mirrors server-side rules
- Password strength indicator (Weak / Fair / Good / Strong)
- Show/hide password toggles
- Accessible: `aria-invalid`, `aria-describedby`, focus rings, keyboard navigation
- Mobile-responsive card layout (375 px → 1440 px)
- bcrypt with 12 salt rounds
- Rate limiting on signup endpoint

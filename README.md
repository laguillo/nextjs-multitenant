# Multi-Tenant Starter

A production-ready multi-tenant SaaS starter built with Next.js, Better Auth, Prisma, and shadcn/ui. Each organization gets its own isolated space with scoped auth, role-based access control, and transactional email flows, all pre-configured.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/nextjs-multitenant-template?referralCode=HKQvZr&utm_medium=integration&utm_source=template&utm_campaign=generic)

## Features

- **Tenant isolation**: every organization lives at `/tenant/[slug]` with its own members, roles and settings.
- **Auth**: email and password with verification, Google OAuth (optional), password reset and session handling.
- **Invitations**: invite members by email. Token, delivery and membership are handled for you.
- **Roles**: `owner` and `member` by default, defined with Better Auth's access control in `src/lib/auth-permissions.ts`.
- **Email**: verification, password reset and invitation emails, built with React Email and sent with Resend.
- **Typed end to end**: Zod validates every server action and input; Prisma types the database layer.
- **UI**: shadcn/ui components on Tailwind CSS v4, with light and dark mode.

## Stack

- **Next.js 16** (App Router): platform and tenant routing in one repo
- **Better Auth**: email and password, Google OAuth, organizations (tenants), admin and RBAC
- **Prisma 7** with **PostgreSQL**: organization, member and invitation models
- **shadcn/ui** and **Tailwind CSS v4**: component library and styling
- **React Email** and **Resend**: transactional emails
- **Bun**: package manager and runtime

## Requirements

- [Bun](https://bun.sh) 1.x
- A PostgreSQL database (local or hosted)
- A [Resend](https://resend.com) API key, if you want emails to be sent

## Getting started

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

| Variable                      | Description                                                                                                     |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_NAME`        | Name shown in the app and in emails.                                                                            |
| `NEXT_PUBLIC_APP_URL`         | Public URL of the app, for example `http://localhost:3000`.                                                     |
| `NEXT_PUBLIC_ROOT_DOMAIN`     | Root domain. Use `localhost` locally and `yourdomain.com` in production. Subdomains of this domain are tenants. |
| `BETTER_AUTH_SECRET`          | Secret used to sign sessions. Generate one with `openssl rand -base64 32`.                                      |
| `BETTER_AUTH_URL`             | Base URL of Better Auth, usually the same as `NEXT_PUBLIC_APP_URL`.                                             |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Allowed origins for tenant subdomains, for example `http://*.localhost:3000`.                                   |
| `DATABASE_URL`                | PostgreSQL connection string.                                                                                   |
| `RESEND_API_KEY`              | Resend API key for sending emails.                                                                              |
| `EMAIL_SENDER_NAME`           | Sender name in emails.                                                                                          |
| `EMAIL_SENDER_ADDRESS`        | Sender address in emails. It must be a verified domain in Resend.                                               |

Optional, for Google sign-in:

| Variable               | Description                            |
| ---------------------- | -------------------------------------- |
| `GOOGLE_CLIENT_ID`     | OAuth client ID from Google Cloud.     |
| `GOOGLE_CLIENT_SECRET` | OAuth client secret from Google Cloud. |

### 3. Set up the database

Apply the migrations:

```bash
bunx prisma migrate dev
```

Optionally, load sample data:

```bash
bun run seed
```

The seed script clears existing data before it runs. Read `prisma/seed.ts` for the demo accounts it creates.

### 4. Start the dev server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routing

The app has two routing domains.

**Platform**, for the SaaS owner and its users:

| Route                                                      | Access                        |
| ---------------------------------------------------------- | ----------------------------- |
| `/`                                                        | Public landing page           |
| `/signup`, `/login`, `/forgot-password`, `/reset-password` | Public                        |
| `/dashboard`                                               | Signed-in users               |
| `/admin`                                                   | Users with `role === 'admin'` |

**Tenant**, one space per organization at `/tenant/[slug]`:

| Route                     | Access                      |
| ------------------------- | --------------------------- |
| `/tenant/[slug]/login`    | Tenant-scoped login         |
| `/tenant/[slug]`          | Members of the organization |
| `/tenant/[slug]/members`  | Members of the organization |
| `/tenant/[slug]/settings` | Members of the organization |

In production, tenants can also be served from subdomains (`[slug].yourdomain.com`). The proxy in `src/proxy.ts` rewrites those requests to the matching `/tenant/[slug]` route.

## Auth and access control

- Better Auth is configured in `src/lib/auth.ts`, with the `organization`, `admin`, `lastLoginMethod` and `nextCookies` plugins.
- In client components, import `authClient` from `src/lib/auth-client.ts`.
- In server components and server actions, call `isAuthenticated()` from `src/server/users.ts`.
- `src/proxy.ts` checks sessions for `/dashboard` and `/admin`. Each layout then validates the role or membership it needs, so access is checked in more than one place.

## Project structure

```text
prisma/                 Schema, migrations and seed script
src/app/(auth)/         Sign up, log in, password reset
src/app/(protected)/    Dashboard and admin areas
src/app/tenant/[slug]/  Tenant areas
src/app/(public)/       Landing page
src/components/         Layout components and shadcn/ui components
src/components/emails/             React Email templates
src/lib/                Auth, Prisma client and helpers
src/schemas/            Zod schemas shared by forms and actions
src/server/             Server actions for users, organizations and members
```

## Commands

```bash
bun dev                      # start the dev server
bun build                    # production build
bun run start                # serve the production build
bun lint                     # run oxlint
bun run seed                 # load sample data

bunx prisma migrate dev      # create and apply a migration
bunx prisma migrate deploy   # apply pending migrations in production
bunx prisma generate         # regenerate the Prisma client
bunx prisma studio           # open the database browser

bunx shadcn add <component>  # add a shadcn/ui component
```

The Prisma client is generated to `src/generated/prisma`. Always import it from `@/generated/prisma/client`.

## Deploy

The fastest option is the Railway template, which provisions the app and a PostgreSQL database. Add the environment variables above in the Railway dashboard, then run `bunx prisma migrate deploy` once the database is ready.

## Known limitations

- The dashboard and admin sample pages (Projects, Billing, Users, Subscriptions, Analytics and similar) use static sample data. Their buttons do not perform actions yet.
- The tenant Settings page is read-only.

## License

MIT

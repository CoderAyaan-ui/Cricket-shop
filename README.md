# Cricket Shop (Next.js)

A demo Next.js app for a cricket equipment store with authentication (Neon/Postgres via Prisma), product listings, filters/sorting, cart, and Stripe checkout.

Getting started

1. Copy `.env.example` to `.env` and fill in the Neon/Postgres `DATABASE_URL`, `NEXTAUTH_SECRET`, and Stripe keys.
2. Install dependencies: `pnpm install` or `npm install`.
3. Run Prisma migrate: `pnpm prisma:migrate` (or `npm run prisma:migrate`).
4. Seed sample products: `pnpm prisma:seed` (or `npm run prisma:seed`).
5. Start dev server: `pnpm dev` (or `npm run dev`).

Notes
- Auth uses NextAuth with credentials (email/password) and Prisma adapter. Signup endpoint hashes passwords.
- Tailwind is configured with an olive/white theme.
- For production on Vercel, add environment variables in the dashboard and configure Neon DB.

This repo is a starting point and contains minimal implementations for each feature requested. Expand and secure for production use before launching.

---

## Development

- Install dependencies: `npm install` or `pnpm install`
- Copy `.env.example` to `.env` and fill values (Neon DATABASE_URL and Stripe keys)
- Run Prisma migrate: `npm run prisma:migrate`
- Seed database: `npm run prisma:seed`
- Start dev: `npm run dev`

### Connect to Neon (Postgres) — step by step

1. Create a free Postgres database on Neon (https://neon.tech). After creation, grab the connection string (it's a `postgresql://...` URL).
2. In the project root copy `.env.example` to `.env` and set `DATABASE_URL` to the Neon connection string. Example `.env` snippet:

```
DATABASE_URL="postgresql://<USER>:<PASSWORD>@<HOST>:5432/<DATABASE>?schema=public"
NEXTAUTH_SECRET="your_nextauth_secret_here"
NEXTAUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

3. On Neon you may need to create a separate shadow database used by Prisma Migrate. If Prisma asks for a shadow database URL during `prisma migrate dev`, provide a separate Neon DB connection string (create a small temporary DB in Neon) or skip migrations and use `prisma db push` (see below).

4. Run one of the following to apply schema and seed data:

Apply migrations (recommended when you can provide a shadow DB):
```bash
# install dependencies
npm install

# run migrations (Prisma may prompt for a shadow DB URL)
npm run prisma:migrate

# seed sample data
npm run prisma:seed

# start dev server
npm run dev
```

Or, if you can't or don't want to use migrations with a shadow DB, push the schema directly (no migration history):
```bash
npm install
npm run prisma:push
npm run prisma:seed
npm run dev
```

5. After the app is running, visit `http://localhost:3000/signup` to create an account, then `http://localhost:3000/login` to sign in.

Notes:
- Keep your `NEXTAUTH_SECRET` safe; use a secure random value in production.
- For production deployments (Vercel, Netlify, etc.) set environment variables in the deployment settings rather than committing `.env`.
- If you see errors during `npm install` about `next` / `next-auth` versions, update `package.json` versions or tell me and I can align them for you.

## Notes
- Replace placeholder environment variables with your Neon Postgres connection string and Stripe test keys.
- NextAuth uses `NEXTAUTH_SECRET` and the `Credentials` provider for demo login/sign-up flow. For production consider OAuth providers and email verification.
- Stripe checkout is configured in `pages/api/checkout.ts` for demo purposes only.


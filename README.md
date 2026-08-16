# Rahim Marble Company — Website

A production-ready website for Rahim Marble Company, a premium marble dealer, manufacturer and
supplier based in Delhi. Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS,
and Prisma + PostgreSQL.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database / ORM:** PostgreSQL + Prisma
- **Forms & Validation:** React Hook Form + Zod
- **Auth:** Custom admin auth — bcryptjs (password hashing) + jose (signed HTTP-only session cookie)
- **Animation:** Framer Motion
- **Icons:** Lucide React

No NextAuth/Auth.js, no nodemailer, no experimental/beta packages.

## Prerequisites

- Node.js 18.18+ (Node 20 LTS recommended)
- A PostgreSQL database (local, or a hosted provider such as Neon, Supabase, or Railway)

## 1. Install dependencies

```bash
npm install
```

This project does **not** require `--force` or `--legacy-peer-deps`. If you ever see an ERESOLVE
error, it means a dependency was changed incorrectly — do not suppress it, fix the version instead.

## 2. Configure environment variables

Copy the example file and fill in real values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `ADMIN_EMAIL` | Email for the seeded admin account |
| `ADMIN_PASSWORD` | Password for the seeded admin account |
| `SESSION_SECRET` | Long random string used to sign admin session cookies |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (used in metadata/sitemap) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number (with country code, digits only) |
| `NEXT_PUBLIC_CONTACT_PHONE` | Displayed contact phone number |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Displayed contact email |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | Displayed showroom address |

Generate a session secret:

```bash
openssl rand -base64 32
```

## 3. Set up the database

Push the Prisma schema to your database:

```bash
npx prisma generate
npm run db:push
```

Seed sample data (products, gallery images, testimonials, and the first admin account):

```bash
npm run db:seed
```

This creates an admin login using `ADMIN_EMAIL` / `ADMIN_PASSWORD` from your `.env` file.

## 4. Run locally

```bash
npm run dev
```

Visit:
- Website: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

## 5. Production build

```bash
npm run build
npm run start
```

`npm run build` automatically runs `prisma generate` first (via the `postinstall` and `build`
scripts), so the Prisma Client is always in sync with `schema.prisma`.

## Project Structure

```
src/
  app/                    # Routes (App Router)
    (public pages)        # /, /about, /products, /products/[slug], /gallery,
                           # /contact, /inquiry, /quotation, /testimonials
    admin/                 # Admin panel (protected by middleware)
    api/                   # Route handlers (public + admin)
    sitemap.ts / robots.ts
  components/
    site/                  # Public-facing components
    admin/                 # Admin panel components
    ui/                    # Shared low-level UI primitives
  lib/                     # Prisma client, session, validation, utils
  middleware.ts            # Protects /admin/* routes
prisma/
  schema.prisma
  seed.ts
```

Only `src/app` is used (no top-level `app/` directory), and there are no duplicate routes or
configuration files.

## Admin Panel

- Login at `/admin/login` with the credentials from your `.env` / seed output.
- Manage Products, Inquiries, Quotations (with status + internal notes), Gallery images, and
  Testimonials from the dashboard.
- All `/admin/*` routes (except `/admin/login`) are protected by `src/middleware.ts`, which
  verifies the signed session cookie before allowing access.
- All admin API routes additionally re-check the session server-side before mutating data.

## Deploying to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Rahim Marble Company website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

Do **not** commit `.env`, `node_modules`, or `.next` — these are already excluded in `.gitignore`.

## Deploying to Vercel

1. Push the repository to GitHub (see above).
2. In the Vercel dashboard, click **New Project** and import the repository.
3. Framework preset: Vercel will auto-detect **Next.js** — leave the build command as
   `npm run build` and do not set a custom output directory.
4. Add the same environment variables from `.env` (`DATABASE_URL`, `ADMIN_EMAIL`,
   `ADMIN_PASSWORD`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`,
   `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_ADDRESS`) in
   **Project Settings → Environment Variables**. Use your production database URL.
5. Deploy. After the first deploy, run the database push and seed once against your production
   database (from your local machine, pointing `DATABASE_URL` at production, or via a one-off
   script):
   ```bash
   npx prisma db push
   npm run db:seed
   ```
6. Visit `https://<your-project>.vercel.app/admin/login` to confirm the admin panel works.

## Notes

- Product images use remote URLs (e.g. Unsplash for seed data). In the admin panel, add products
  and gallery images by pasting hosted image URLs — no file upload storage is wired up in this
  version.
- The public API routes (`/api/inquiries`, `/api/quotations`, `/api/contact`) include basic
  in-memory rate limiting. For a multi-instance/serverless deployment at scale, swap this for a
  shared store such as Upstash Redis.

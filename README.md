# My Digital Setups — Website Starter

A modern, animated Next.js starter for the My Digital Setups e-commerce agency website —
includes customer login/signup, an admin panel (users + leads + pricing), and an
animated homepage. This is a **working foundation** — continue building the remaining
pages (marketplace pages, quick-commerce pages, pricing, portfolio etc.) on top of it.

---

## What's already built

- ✅ Animated homepage (hero, stat counters, services grid, marquee, CTA)
- ✅ Sticky navbar with animated mobile menu
- ✅ Footer with all business info
- ✅ Floating WhatsApp button
- ✅ Customer signup (`/signup`) + login (`/login`, email/password + Google OAuth ready)
- ✅ Contact form (`/contact-us`) that saves leads to the database
- ✅ Admin login (`/admin/login`) + Admin dashboard (`/admin`) with live stats
- ✅ Admin Users page (`/admin/users`) — search + CSV export
- ✅ Admin Leads page (`/admin/leads`) — status pipeline (New/Contacted/Converted/Closed)
- ✅ MongoDB models: User, Lead, PricingPlan, SiteContent
- ✅ Middleware protecting all `/admin/*` and `/dashboard/*` routes
- ✅ Seed script to create your first admin login

## What you still need to build

- `/dashboard` (customer's own area) — currently just protected by middleware, needs UI
- `/admin/pricing` and `/admin/content` pages — models exist, UI/forms don't yet
- `/forgot-password` flow (needs an email service like Resend or Nodemailer configured)
- All the marketing pages: marketplace pages (Amazon, Flipkart, Meesho...), quick-commerce
  pages, `/pricing`, `/portfolio`, `/about-us`, `/careers`, `/our-tools`, legal pages
- PATCH route for updating lead status permanently (currently only updates in the UI,
  not saved to DB — see `app/admin/leads/page.tsx` comment)
- Email verification on signup

---

## Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Copy `.env.example` to `.env.local` and fill in real values:
```bash
cp .env.example .env.local
```

You'll need:
- **MONGODB_URI** — create a free cluster at https://www.mongodb.com/cloud/atlas, get the connection string
- **NEXTAUTH_SECRET** — generate one with: `openssl rand -base64 32`
- **GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET** — from Google Cloud Console if you want Google login (optional, credentials login works without it)

### 3. Seed the database (creates your first admin login)
```bash
npm run seed
```
This creates:
- Admin login: `admin@mydigitalsetups.in` with the `SEED_ADMIN_PASSWORD` you set in `.env.local` before seeding (⚠️ to change it later — there's no UI for it yet, update directly in MongoDB or build the `/admin/settings` page)
- 3 sample pricing plans

### 4. Run the dev server
```bash
npm run dev
```
Visit http://localhost:3000

- Homepage: `/`
- Customer signup: `/signup`
- Customer login: `/login`
- Admin login: `/admin/login`
- Admin dashboard: `/admin`

### 5. Build for production
```bash
npm run build
npm run start
```

---

## Folder structure
```
app/
  page.tsx              → Homepage
  layout.tsx            → Root layout (Navbar, Footer, Providers)
  login/, signup/        → Customer auth pages
  contact-us/            → Lead capture form
  dashboard/             → Customer dashboard (build this next)
  admin/
    login/               → Admin login
    page.tsx             → Admin dashboard
    users/                → Registered users table
    leads/                → Leads/inquiries table
    pricing/, content/, settings/  → (stub folders, build these next)
  api/
    auth/[...nextauth]/   → NextAuth config
    users/                → Signup + list users API
    leads/                → Lead capture + list leads API
components/
  Navbar.tsx, Footer.tsx, WhatsAppButton.tsx
  StatCounter.tsx        → Animated number counter
  ServiceCard.tsx        → Animated service card
models/
  User.ts, Lead.ts, PricingPlan.ts, SiteContent.ts
lib/
  db.ts                  → MongoDB connection helper
scripts/
  seed.js                → Creates admin user + sample data
middleware.ts            → Protects /admin/* and /dashboard/* routes
```

---

## Deployment (recommended: free tier)
1. Push this project to a GitHub repo
2. Import it into [Vercel](https://vercel.com) — free tier is enough to start
3. Add all your `.env.local` variables in Vercel's Project Settings → Environment Variables
4. Your MongoDB Atlas free tier (M0) cluster works fine for early traffic
5. Point your domain (mydigitalsetups.in) to Vercel via DNS — this replaces your WordPress hosting entirely, cutting hosting cost

---

## Notes on brand styling
Colors are defined in `tailwind.config.ts`:
- `brand.dark` = `#1C1D21` (main background)
- `brand.darker` = `#101114` (navbar/footer background)
- `brand.gold` = `#D4AF37` (accent/CTA color)

Change these to update the whole site's color scheme in one place.

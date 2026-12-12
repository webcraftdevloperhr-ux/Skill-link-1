# SiteMarket — Digital Product Hub

A Next.js App Router foundation for a digital marketplace. This repository is being rebuilt on the existing `main` branch.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS v4 and Framer Motion-ready UI foundation
- Supabase Auth + PostgreSQL with Row Level Security
- Vercel deployment target

## Local setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Create a **new Supabase project dedicated to SiteMarket** and fill in the public project URL and publishable/anon key.
4. Run `npm install`, then `npm run dev`.
5. Open http://localhost:3000.

## Database
Review and apply `supabase/migrations/0001_sitemarket_core.sql` only to the new SiteMarket project. The migration is a foundation, not the complete requested schema. Add and test the remaining marketplace tables, policies, triggers and storage rules before enabling seller uploads or order fulfilment.

## Security notes
- Never commit `.env.local` or secrets.
- Never expose a Supabase service-role/secret key in a `NEXT_PUBLIC_*` variable.
- Never mark an order paid from a browser callback. Verify provider signatures server-side and reconcile payment webhooks before granting downloads.
- Product files must live in a private Storage bucket and be served through short-lived signed URLs after checking paid order ownership.
- Role grants must be controlled by trusted server/admin workflows, never user-editable profile metadata.
- Payment providers require their own account approval and business/KYC checks; do not enable live payments until those are complete.

## Current implementation status
- Initial Next.js app scaffold and responsive SiteMarket landing page.
- Supabase browser/server client helpers and session-refresh middleware.
- Initial core SQL schema and baseline RLS policies.
- Remaining work: full auth screens/actions, marketplace search/detail/cart/wishlist, seller verification and product workflows, customer/seller/affiliate/admin dashboards, secure file delivery, verified payment routes/webhooks, legal content, tests, SEO sitemap/robots, and deployment configuration.

## Deployment
Import this repository into Vercel, configure the same environment variables, deploy a preview, run database migrations against the dedicated SiteMarket Supabase project, then validate auth, RLS and payment webhooks before production.


## Phase 1 — Blue + Orange foundation
- Existing `main` was inspected before changes; implementation is isolated on `phase-1-blue-orange`.
- Storefront theme updated to professional blue and orange with light surfaces, responsive layout and reduced-motion support.
- Existing Supabase project URL remains configured in `.env.example`; credentials must be supplied through Vercel/local environment variables, not committed.
- No database migration was applied during Phase 1. The existing Supabase project's schema must be inspected before applying or changing migrations.

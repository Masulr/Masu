# MASU — Global Universal Marketplace

A fresh Next.js foundation for the MASU marketplace.

## Stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase (browser client)

## Local setup
1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or the Supabase publishable key).
4. Run `npm run dev`.

The existing Supabase database is not modified by this repository. Review `supabase/README.md` before applying any additional SQL.

## Status
Foundation only; deployment, production build verification, authentication flows, moderation, storage, and full marketplace workflows remain to be completed.
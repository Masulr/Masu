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

For Netlify, set both variables in the production environment. After changing environment variables, trigger a new production deploy so the build receives the updated values.

The existing Supabase database is not modified by this repository. Review `supabase/README.md` before applying any additional SQL.

## Status
The initial sign-in and registration UI is implemented with Supabase Auth calls. Production authentication, database profile synchronization, moderation, storage, and full marketplace workflows still require verification and completion.
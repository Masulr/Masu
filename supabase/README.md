# Supabase setup notes

The MASU Supabase project already contains the profiles and listings tables according to the setup completed before this repository was created.

This repository intentionally does not re-run or replace the existing SQL schema. Before enabling live listing reads, sign-in, seller submissions, image uploads or moderation, inspect the exact table columns, RLS policies, storage buckets and auth URL configuration in the Supabase dashboard.

Never put a Supabase service_role or secret key in browser code or commit it to GitHub. Only the public publishable/anon key belongs in NEXT_PUBLIC_SUPABASE_ANON_KEY.

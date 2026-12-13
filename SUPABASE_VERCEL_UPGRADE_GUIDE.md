# CLIENTFLOW AI — Supabase & Vercel Upgrade Guide

## 1. Files Included in This Upgrade
- `package.json`: Adds `@supabase/supabase-js` while preserving React, Vite, and Tailwind dependencies.
- `supabase_migration.sql`: Complete PostgreSQL schema (`profiles`, `subscription_plans`, `agencies`, `property_listings`, `agency_faqs`, `leads`, `conversations`, `viewing_requests`), indexes, automatic signup trigger, strict Row Level Security (RLS), and rate-limited public widget RPC functions.
- `src/App.jsx`: Upgraded existing CLIENTFLOW AI application with persistent Supabase Auth (registration, login, logout, password reset/recovery, session restoration), PostgreSQL CRUD, strict `pending_activation` and `suspended` enforcement, and Selar Starter Plan checkout (`https://selar.com/52yq20j52k`).

## 2. Step-by-Step Manual Setup
1. **Create Supabase Project:** Sign in at https://supabase.com/dashboard and create a new project.
2. **Run SQL Migration:** Open **SQL Editor → New query**, paste the full contents of `supabase_migration.sql`, and click **Run**.
3. **Configure Auth URLs:** In **Authentication → URL Configuration**, set Site URL to `https://clientflow-ai-6siv.vercel.app` and add `https://clientflow-ai-6siv.vercel.app/**` to Redirect URLs.
4. **Promote Super Admin:** Register your admin account on the site, then run in Supabase SQL Editor:
   `update public.profiles set role = 'super_admin' where lower(email) = lower('YOUR_ADMIN_EMAIL@example.com');`
5. **Upload to GitHub:** Upload the extracted project files (preserving `src/App.jsx`, `src/main.jsx`, `src/index.css`) to your existing GitHub repository.
6. **Add Vercel Environment Variables:** In Vercel → Settings → Environment Variables, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (never expose `service_role`), then redeploy.

## 3. Verification & Testing Checklist (Tests A–J)
Live database tests could not be executed automatically because your private Supabase project credentials are not stored here. After deploying, verify:
- **TEST A–B:** Register Company A → confirm `pending_activation` status blocks dashboard features.
- **TEST C–F:** Super Admin activates Company A → Company A logs in, logs out, logs back in, and closes/reopens browser with session restored.
- **TEST G:** Register/activate Company B → confirm Company B cannot see Company A's records (RLS).
- **TEST H–J:** Suspend and reactivate Company A → confirm access blocks/restores and listings, FAQs, leads, conversations, and viewing requests remain saved.

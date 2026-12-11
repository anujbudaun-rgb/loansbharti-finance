# LoansBharti 2.0 — Supabase CRM foundation

## Important hosting discovery
The repository's own production notes and `wrangler.jsonc` show that the live site is deployed as a **Cloudflare Worker with Static Assets**, not Netlify. Keep the existing Worker/static-assets deployment, canonical-host redirect, 404 handling, `_redirects`, `_headers`, sitemap and current SEO pages intact. This branch is isolated from `main`.

## Supabase project setup
1. Create a Supabase project in the dashboard.
2. In SQL Editor, run `supabase/migrations/202612110001_initial_crm.sql`.
3. Then run `supabase/migrations/202612110002_google_sheets_outbox.sql` to create the durable Google Sheets retry queue and database trigger.
4. In Authentication > Users, invite/create the owner and calling staff accounts.
5. Insert one row per user in `public.staff_profiles`, using the Auth user's UUID:
   - owner: role `admin`
   - caller: role `agent`
   Set `active=true` and the correct full name.
6. Copy the Project URL and publishable key from Project Settings > API Keys.
7. Add Worker secrets/vars in Cloudflare:
   - `SUPABASE_URL` (normal variable; project URL)
   - `SUPABASE_PUBLISHABLE_KEY` (normal variable; public anon key)
   - `SUPABASE_SECRET_KEY` (**secret**, never put in GitHub or browser code)
- `GOOGLE_SHEETS_WEBHOOK_URL` (existing Apps Script web app URL; already configured in the branch's Wrangler vars)

## Deploy
The Cloudflare Worker must retain its existing static assets binding `ASSETS`. The branch's `wrangler.jsonc` contains the project URL, publishable key, Sheets webhook URL and a five-minute retry cron. Keep `SUPABASE_SECRET_KEY` as an encrypted Cloudflare runtime secret. Deploy this branch only to a preview environment first. Do not switch production traffic until the lead form and CRM are tested end-to-end.

## Current status / limitations
- `admin.html` is a private, noindex CRM UI for sign-in, viewing leads, and changing lead status.
- `admin.js` stores the short-lived access token in sessionStorage only.
- The Worker API routes are added in `worker.js` in this branch.
- The existing public form UI, field names, validation and success/error area are preserved. On this branch, submission now posts to `/api/leads`; the Worker writes the lead to Supabase and a database trigger creates a Sheets outbox row. The Worker attempts immediate Sheets delivery and retries pending rows on a five-minute cron. The live `main` branch is unchanged.
- Supabase project creation, staff invitations, secrets, and Cloudflare deployment require owner access in your dashboards. No credentials should be sent in chat.
- The initial CRM migration intentionally denies direct browser table access; all privileged lead access is mediated by the Worker after JWT and staff-role checks.


## Project connection values
Project URL: `https://bmtmpvolfanpwblqeidt.supabase.co`
Publishable key: supplied by the owner; set as the Cloudflare Worker variable `SUPABASE_PUBLISHABLE_KEY`.
Do not add the secret key to this repository or send it in chat.

## Google Sheets dual-save
The draft branch routes the preserved form through the Worker. Supabase is the primary write; the database trigger transactionally creates a durable Sheets outbox row, and the Worker attempts delivery immediately and retries every five minutes. Verify the Apps Script endpoint's success response and duplicate behavior during preview QA before production.

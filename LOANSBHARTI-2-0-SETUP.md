# LoansBharti 2.0 — Supabase CRM foundation

## Important hosting discovery
The repository's own production notes and `wrangler.jsonc` show that the live site is deployed as a **Cloudflare Worker with Static Assets**, not Netlify. Keep the existing Worker/static-assets deployment, canonical-host redirect, 404 handling, `_redirects`, `_headers`, sitemap and current SEO pages intact. This branch is isolated from `main`.

## Supabase project setup
1. Create a Supabase project in the dashboard.
2. In SQL Editor, run `supabase/migrations/202612110001_initial_crm.sql`.
3. In Authentication > Users, invite/create the owner and calling staff accounts.
4. Insert one row per user in `public.staff_profiles`, using the Auth user's UUID:
   - owner: role `admin`
   - caller: role `agent`
   Set `active=true` and the correct full name.
5. Copy the Project URL and anon/public key from Project Settings > API.
6. Add Worker secrets/vars in Cloudflare:
   - `SUPABASE_URL` (normal variable; project URL)
   - `SUPABASE_PUBLISHABLE_KEY` (normal variable; public anon key)
   - `SUPABASE_SECRET_KEY` (**secret**, never put in GitHub or browser code)

## Deploy
The Cloudflare Worker must retain its existing static assets binding `ASSETS`. Add the three Supabase variables/secrets to the Worker environment, then deploy this branch only to a preview environment first. Do not switch production traffic until the lead form and CRM are tested end-to-end.

## Current status / limitations
- `admin.html` is a private, noindex CRM UI for sign-in, viewing leads, and changing lead status.
- `admin.js` stores the short-lived access token in sessionStorage only.
- The Worker API routes are added in `worker.js` in this branch.
- The current public website form and its Google Apps Script destination are intentionally unchanged in this first foundation commit. Do not remove the existing form path until a real Supabase test lead is confirmed and the form is switched over.
- Supabase project creation, staff invitations, secrets, and Cloudflare deployment require owner access in your dashboards. No credentials should be sent in chat.
- The initial CRM migration intentionally denies direct browser table access; all privileged lead access is mediated by the Worker after JWT and staff-role checks.


## Project connection values
Project URL: `https://bmtmpvolfanpwblqeidt.supabase.co`
Publishable key: supplied by the owner; set as the Cloudflare Worker variable `SUPABASE_PUBLISHABLE_KEY`.
Do not add the secret key to this repository or send it in chat.

## Google Sheets dual-save
The public form remains on its existing Apps Script route until the Supabase insert and a separate Sheets append have both been tested. The production switch must use a durable retry/outbox approach so a Sheets outage cannot lose the primary CRM lead.

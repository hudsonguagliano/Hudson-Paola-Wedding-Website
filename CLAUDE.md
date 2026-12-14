# CLAUDE.md

Rules for working in this repo. **This repo is public.**

## Git workflow
- Never commit or push directly to `main`.
- All work happens on a branch (e.g. `v1`, `v2-rsvp`, `fix-countdown`) and reaches `main` only through a pull request.
- Don't merge PRs. Hudson or Paola merges.

## Secrets and personal info
- Never put secrets in the code: secret API keys, tokens, passwords, database connection strings. (The Supabase project URL and publishable key are public by design.) Use environment variables (Vercel project settings) and keep `.env*` files out of git.
- Never put personal info in the code: guest lists, guest names, phone numbers, emails, or home addresses. Public venue addresses (the church) are fine. Paola's and Hudson's phone numbers in the contact line under the RSVP are there on purpose (their choice); don't add other personal numbers or emails.
- Never put a secret key (`sb_secret_...`) in code, config, docs, or chat, and never ask for one. The site only uses the publishable key in `config.js`.

## Project
- `README.md` describes the site as it is now (sections, RSVP, email, hosting). Update it when a change affects any of those.
- Plain HTML, CSS, and JS. No frameworks, no build step. Deployed as a static site on Vercel.
- Phone first: design for small screens, then widen.
- Unfilled content is placeholder text marked with a `TODO` comment so it's easy to find.
- Our own photos and our own words. Inspired by other sites, never copied.

## Hosting
- Live at https://hudson-paola-wedding-website.vercel.app
- Vercel deploys automatically from `main`: every merged PR goes live, so anything on `main` is public.

## Database (Supabase) rules
- RSVP data lives only in Supabase. Guest names never go in the code, the repo, test files, or commit messages. CSV exports stay out of the repo.
- Every new table gets Row Level Security enabled in the same SQL that creates it, with `revoke all` from `public`, `anon`, and `authenticated`, then only the grants and policies it needs. Auto-grant is off and auto-RLS is on in this project; still be explicit. Copy the pattern in `supabase/setup.sql`.
- `rsvps` is insert-only for the public key: no select, update, or delete. Keep it that way.
- Every view over guest data uses `with (security_invoker = true)` and revokes all from `public`, `anon`, and `authenticated` (see `supabase/reports.sql`). Without that, a view could let the public key read RSVPs.
- After changing the database, test with the publishable key that allowed actions work and everything else is refused. Any test RSVP uses an obviously fake name and gets deleted in the dashboard afterwards.
- RSVP emails: `supabase/functions/notify-rsvp/index.ts` is the source of truth for the deployed Edge Function. Never commit, ask for, or handle the Resend API key, the webhook secret, or the notification email address; they live only in Supabase secrets. Escape all guest text in emails and never log guest details.

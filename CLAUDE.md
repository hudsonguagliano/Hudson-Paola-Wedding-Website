# CLAUDE.md

Rules for working in this repo. **This repo is public.**

## Git workflow
- Never commit or push directly to `main`.
- All work happens on a branch (e.g. `v1`, `v2-rsvp`, `fix-countdown`) and reaches `main` only through a pull request.
- Don't merge PRs. Hudson or Paola merges.

## Secrets and personal info
- Never put secrets in the code: API keys, tokens, passwords, database URLs. Use environment variables (Vercel project settings) and keep `.env*` files out of git.
- Never put personal info in the code: guest lists, guest names, phone numbers, emails, or home addresses. Public venue addresses (the church) are fine.
- RSVP data (version 2) lives only in the database, never in the repo, and guests can add an RSVP but never read anyone else's.

## Project
- `README.md` is the spec and the source of truth for sections, look, and scope.
- Plain HTML, CSS, and JS. No frameworks, no build step. Deployed as a static site on Vercel.
- Phone first: design for small screens, then widen.
- Unfilled content is placeholder text marked with a `TODO` comment so it's easy to find.
- Our own photos and our own words. Inspired by other sites, never copied.

## Hosting
- Live at https://hudson-paola-wedding-website.vercel.app
- Vercel deploys automatically from `main`: every merged PR goes live, so anything on `main` is public.

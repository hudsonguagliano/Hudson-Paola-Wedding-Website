# Hudson & Paola Wedding Website

Everything our guests need for the wedding, in one place and easy to read on a phone.

**Live:** https://hudson-paola-wedding-website.vercel.app
**Date:** Saturday, August 21, 2027
**Place:** The Neighborhood Church, Palos Verdes Estates, CA

## What's on the page
1. **Hero:** our photo and the menu
2. **Countdown** to the 4:00 PM ceremony
3. **The Day:** photos, ceremony, cocktail hour, dinner, dancing, after party
4. **Details:** travel, welcome party (TODO), and five hotels from most to least expensive
5. **Dress code:** Summer Formal
6. **Directions:** venue photo, church address, and a Maps link
7. **Registry:** link to our Zola registry, over a faded photo of the church
8. **Our story:** our photo and how we met, told as a story
9. **FAQ:** parking, plus-ones, what to wear
10. **RSVP:** the form described below (respond by June 30, 2027), with "Add to calendar" buttons underneath (Apple/Outlook file `wedding.ics`, and Google Calendar), then "Feel free to contact us with any questions" with Paola's and Hudson's numbers
11. **Closing:** "We can't wait to celebrate with you"
12. **Scrapbook:** our photos at the very bottom, taped in like beach snapshots, with the two proposal photos on opposite sides (`images/scrap-*.jpg`)

**English / Spanish:** the EN | ES switch in the header (next to the menu) shows the whole page in Spanish, RSVP messages included. The site remembers each guest's choice, and phones set to Spanish open in Spanish. To send someone the Spanish version directly, use https://hudson-paola-wedding-website.vercel.app/?lang=es

Texting the link shows a preview card with our photo, and the browser tab shows an H&P icon.

## How it's built
- Plain HTML, CSS, and JavaScript: `index.html`, `styles.css`, `script.js`. No frameworks, no build step.
- **Spanish:** English text lives in `index.html`; the Spanish lives in `i18n.js`, matched by each element's `data-i18n` key. When you change English text, update its Spanish in `i18n.js` too.
- **Hosting:** Vercel. Every merge to `main` goes live automatically, about a minute later.
- **Look:** espresso, cream, sage, and gold; script titles, spaced capital labels, italic serif text. Our own photos and our own words.

## RSVPs
- Guests enter their full name, whether they're attending (heart or X), and an optional song request. Each guest named on an invitation RSVPs separately.
- RSVPs save to a **Supabase** table, `rsvps`. The site's public key can only **add** RSVPs; it can't read, change, or delete them. Only we can see them, in the Supabase dashboard.
- Database setup: `supabase/setup.sql`, run once in the Supabase SQL Editor.
- **Summaries:** `supabase/reports.sql` adds four private views in Supabase → Table Editor: `rsvp_summary` (totals), `rsvp_attending` (A to Z), `rsvp_songs` (for the DJ), and `rsvp_possible_duplicates`.

## RSVP email
Each new RSVP emails us the guest's name, their answer, and their song request.
- A Supabase **Database Webhook** on new `rsvps` rows calls the **Edge Function** `notify-rsvp`, which sends the email through **Resend**.
- Code: `supabase/functions/notify-rsvp/index.ts`. It's deployed by pasting it into Supabase → Edge Functions, so keep the two in sync.
- Only the webhook can trigger the function: it must send a secret header. Guest text is escaped in the email, and guest details never go in the logs.
- If an email fails, the RSVP is still saved. Check Edge Functions → `notify-rsvp` → Logs.

## Keep-alive
Supabase pauses free projects after about a week without activity. The GitHub Action `.github/workflows/keep-supabase-awake.yml` pings a tiny `keep_alive()` function every 3 days. It reads no guest data and prints nothing but a status code.

## Keys and secrets
- The Supabase URL and **publishable** key in `config.js` are public by design.
- Everything secret lives outside this repo: the Resend key and webhook secret in Supabase → Edge Functions → Secrets, and the keep-alive key in GitHub → Settings → Secrets.
- This repo is public: no secret keys, guest names, or RSVP data, ever.

## Backups
The Supabase free plan has **no backups**. Export RSVPs to CSV regularly (Supabase → Table Editor → `rsvps` → Export → CSV) and keep the file somewhere private, never in this repo.

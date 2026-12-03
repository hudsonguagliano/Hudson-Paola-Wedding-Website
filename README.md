# Hudson & Paola Wedding Website

A website for the friends and family attending our wedding: everything they need to know in one place, easy to read on a phone.

**Date:** Saturday, August 21, 2027
**Place:** The Neighborhood Church, Palos Verdes Estates, CA
**Theme:** beach wedding

## Who it's for
- Guests, mostly on their phones, checking times, directions, dress code, and hotels
- Us: one link to share instead of answering the same questions over and over

## Look and feel
- Romantic and elegant, inspired by vintage wedding stationery, with a beach touch
- Colors: espresso brown, warm cream, soft sage, and gold accents (maybe a hint of ocean blue)
- Fonts: script for section titles, spaced ALL-CAPS serif for labels, italic serif for body text
- Our own photos and our own words. Inspired by other sites, never copied.

## Sections (in order)
1. **Hero:** our photo, menu, "The wedding of Hudson & Paola"
2. **Countdown** to August 21, 2027
3. **Timeline:** TODO: ceremony, cocktail hour, dinner, dance times
4. **Details:** TODO: travel, hotels, any welcome party
5. **Dress code:** TODO
6. **Directions:** church address with a map link
7. **Registry:** TODO: link
8. **Our story:** our photo plus TODO: our story
9. **FAQ:** TODO: questions and answers
10. **RSVP** (version 2)
11. **Closing:** "We can't wait to celebrate with you," with the date and city

## Version 1 does
- Every section above except the RSVP, with placeholder text where TODOs aren't filled in yet
- Works great on a phone
- Live on Vercel

## Version 1 does NOT do
- RSVPs (version 2)
- No guest list, phone numbers, or home addresses anywhere in the code. This repo is public.

## Version 2: RSVP
- Full name (required), attending yes/no (a heart for Yes, an X for No), song request (optional): "What song will get you on the dance floor?"
- Plus-ones: "We've reserved a seat in your honor. Due to limited space, we're only able to accommodate the guests named on your invitation. Please RSVP individually for each guest. Thank you for understanding!"
- RSVP deadline: TODO
- Saved to a database (Supabase) where guests can **add** an RSVP but never **see** anyone else's. Only we can read them.
- Setup: run `supabase/setup.sql` once in the Supabase SQL Editor.
- Keep-alive: a GitHub Action pings Supabase every 3 days so the free project doesn't pause. It needs a repository secret named `SUPABASE_PUBLISHABLE_KEY`. (TODO: the workflow file is added separately, through GitHub's website.)

### RSVP email notifications
Every new RSVP sends us an email with the guest's name, whether they're attending, and their song request.
- A Supabase **Database Webhook** on new rows in `rsvps` calls the **Edge Function** `notify-rsvp`, which sends the email through **Resend**.
- Code: `supabase/functions/notify-rsvp/index.ts` (deployed by pasting it into Supabase → Edge Functions; keep the two in sync).
- Secrets live only in Supabase → Edge Functions → Secrets: `RESEND_API_KEY`, `NOTIFY_EMAIL`, `WEBHOOK_SECRET`.
- Only the webhook can trigger the function: it must send the `x-webhook-secret` header. "Verify JWT" is off on purpose because the publishable key is public.
- If an email fails, the RSVP is still saved. Check Edge Functions → `notify-rsvp` → Logs.

### Backups
The Supabase free plan has **no backups**. Export the RSVPs to CSV regularly (Supabase dashboard → Table Editor → `rsvps` → Export → CSV) and keep the file somewhere private, never in this repo.

## How we'll know it's working
- Guests can find the time, place, and dress code in under 10 seconds on a phone
- We get fewer "what time is it?" texts

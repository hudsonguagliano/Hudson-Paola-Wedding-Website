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
- Full name, attending yes/no, meal choice, song request
- Plus-ones: "We've reserved a seat in your honor. Your invitation lists everyone included."
- Saved to a database where guests can **add** an RSVP but never **see** anyone else's. Only we can read them.

## How we'll know it's working
- Guests can find the time, place, and dress code in under 10 seconds on a phone
- We get fewer "what time is it?" texts

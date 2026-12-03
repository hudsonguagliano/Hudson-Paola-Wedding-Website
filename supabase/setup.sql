-- Hudson & Paola wedding site: database setup.
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to run again.
--
-- This project has auto-grant OFF and auto-RLS ON, so nothing is reachable
-- by the public key unless it is granted below. We grant the minimum:
--   * rsvps: the public key can only INSERT. No select, update, delete.
--   * keep_alive(): the public key can call it. It touches no tables.
-- Only Hudson and Paola can read RSVPs, through the Supabase dashboard.

-- The public key needs to see the schema to reach anything in it.
grant usage on schema public to anon;


-- ---------------------------------------------------------------------------
-- RSVPs
-- ---------------------------------------------------------------------------

create table if not exists public.rsvps (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),

  -- 1 to 100 characters, and not just spaces
  full_name    text not null
               check (char_length(full_name) <= 100
                      and char_length(btrim(full_name)) >= 1),

  attending    boolean not null,

  -- optional, up to 200 characters
  song_request text
               check (song_request is null or char_length(song_request) <= 200),

  -- Honeypot: hidden on the form, so people leave it empty. Bots that fill
  -- in every field get their RSVP rejected here.
  website      text
               check (website is null or website = '')
);

alter table public.rsvps enable row level security;

-- Start from nothing, then grant only what guests need.
revoke all on table public.rsvps from public, anon, authenticated;

-- Guests can fill in these four columns and nothing else
-- (id and created_at are always set by the database).
grant insert (full_name, attending, song_request, website)
  on table public.rsvps to anon;

drop policy if exists "Guests can add an RSVP" on public.rsvps;
create policy "Guests can add an RSVP"
  on public.rsvps
  for insert
  to anon
  with check (true);  -- the column checks above do the validating

-- No select, update or delete grants or policies exist, so the public key
-- cannot read, change, or remove any RSVP, including its own.


-- ---------------------------------------------------------------------------
-- Keep-alive
-- ---------------------------------------------------------------------------
-- Supabase pauses free projects after about a week with no database activity.
-- The GitHub Action calls this every 3 days. It returns 'ok' and reads no
-- tables, so it never touches guest data.

create or replace function public.keep_alive()
returns text
language sql
stable
set search_path = ''
as $$ select 'ok'::text $$;

revoke all on function public.keep_alive() from public, anon, authenticated;
grant execute on function public.keep_alive() to anon;


-- Tell the API to pick up the changes right away.
notify pgrst, 'reload schema';

-- RSVP reports: read-only summaries for Hudson & Paola.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to run again. Then open them in Table Editor (they appear with the
-- tables, marked as views).
--
-- Private: the website's public key gets NO access to these views.
-- security_invoker = true makes each view obey the rsvps table's own rules,
-- so even if access were granted by mistake, the public key still couldn't
-- read anything.


-- 1. One-row summary: totals at a glance.
create or replace view public.rsvp_summary
with (security_invoker = true) as
select
  count(*)                                          as total_rsvps,
  count(*) filter (where attending)                 as attending,
  count(*) filter (where not attending)             as not_attending,
  count(*) filter (where nullif(btrim(song_request), '') is not null)
                                                    as song_requests,
  count(*) - count(distinct lower(btrim(full_name))) as possible_duplicates,
  max(created_at)                                   as latest_rsvp
from public.rsvps;


-- 2. Everyone attending, A to Z (seating, catering, place cards).
create or replace view public.rsvp_attending
with (security_invoker = true) as
select
  btrim(full_name)                    as full_name,
  nullif(btrim(song_request), '')     as song_request,
  created_at                          as rsvped_at
from public.rsvps
where attending
order by lower(btrim(full_name));


-- 3. All song requests in one list (for the DJ), oldest first.
create or replace view public.rsvp_songs
with (security_invoker = true) as
select
  btrim(song_request)                 as song_request,
  btrim(full_name)                    as requested_by,
  attending
from public.rsvps
where nullif(btrim(song_request), '') is not null
order by created_at;


-- 4. Names that RSVPed more than once (ignoring capitals and extra spaces).
--    Check these and delete the extra rows in the rsvps table.
create or replace view public.rsvp_possible_duplicates
with (security_invoker = true) as
select
  min(btrim(full_name))               as full_name,
  count(*)                            as times_rsvped,
  bool_or(attending)                  as any_yes,
  bool_or(not attending)              as any_no,
  max(created_at)                     as latest_rsvp
from public.rsvps
group by lower(btrim(full_name))
having count(*) > 1
order by lower(min(btrim(full_name)));


-- Keep all four private: no access for the public key or logged-in users.
revoke all on public.rsvp_summary             from public, anon, authenticated;
revoke all on public.rsvp_attending           from public, anon, authenticated;
revoke all on public.rsvp_songs               from public, anon, authenticated;
revoke all on public.rsvp_possible_duplicates from public, anon, authenticated;

notify pgrst, 'reload schema';

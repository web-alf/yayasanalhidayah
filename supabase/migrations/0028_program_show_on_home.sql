-- 0028_program_show_on_home.sql
-- Admin-curated homepage programs. Rows with show_on_home = true are shown in
-- the homepage "Program" section (max 5, ordered by sort_order). If fewer than
-- 5 are picked, the homepage fills the rest with the highest-traction programs.
-- WP sync (src/lib/wp/sync.ts) never writes this column, so picks survive syncs.
-- Existing RLS policies on public.programs cover the new column.

alter table public.programs
  add column if not exists show_on_home boolean not null default false;

create index if not exists programs_show_on_home_idx
  on public.programs (sort_order)
  where show_on_home and is_published;

-- Backfill: keep today's homepage unchanged by featuring the current top 5
-- (same ordering the homepage used before: raised desc, donors desc, newest).
update public.programs p
set show_on_home = true
from (
  select id
  from public.programs
  where is_published
  order by raised_amount desc nulls last, donatur_count desc nulls last, created_at desc
  limit 5
) top
where p.id = top.id
  and not exists (select 1 from public.programs where show_on_home);

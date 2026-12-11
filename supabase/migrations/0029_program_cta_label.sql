-- 0029_program_cta_label.sql
-- Per-program CTA button text, editable in Admin → Program Donasi.
-- Empty string = use the site default ("Titipkan amanah") in ProgramCard.astro.
-- WP sync (src/lib/wp/sync.ts) never writes this column, so edits survive syncs.
-- Existing RLS policies on public.programs cover the new column.

alter table public.programs
  add column if not exists cta_label text not null default '';

alter table public.programs
  drop constraint if exists programs_cta_label_len;
alter table public.programs
  add constraint programs_cta_label_len check (char_length(cta_label) <= 40);

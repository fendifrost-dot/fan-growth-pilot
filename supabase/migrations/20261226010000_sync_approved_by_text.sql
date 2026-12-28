-- Convert live sync-gate approver columns from uuid to text.
--
-- 20260911150000 declared sample_declaration_approved_by / sync_approved_by as text
-- via ADD COLUMN IF NOT EXISTS. Production already had those columns as uuid, so
-- the additive migration left the uuid type in place. Handlers write the ops
-- actor label "fendi", which uuid rejects, so a Fendi approval cannot record
-- the approver. Eligibility requires both the timestamp and the approver.
--
-- This migration converts the columns to text. It does NOT backfill labels.
-- Existing 2026-09-12 timestamps with null approvers stay incomplete until
-- Fendi approves again through approve_sample_declaration / approve_sync_eligibility.
--
-- Apply via Lovable SQL Editor (paste, don't type). Idempotent.

begin;

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'tracks'
      and column_name = 'sample_declaration_approved_by'
      and data_type = 'uuid'
  ) then
    alter table public.tracks
      alter column sample_declaration_approved_by type text
      using sample_declaration_approved_by::text;
  end if;

  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'tracks'
      and column_name = 'sync_approved_by'
      and data_type = 'uuid'
  ) then
    alter table public.tracks
      alter column sync_approved_by type text
      using sync_approved_by::text;
  end if;
end $$;

comment on column public.tracks.sample_declaration_approved_by is
  'Ops actor label for the Fendi sample-declaration approval (for example fendi). Text, not uuid.';
comment on column public.tracks.sync_approved_by is
  'Ops actor label for the Fendi sync approval (for example fendi). Text, not uuid.';

commit;

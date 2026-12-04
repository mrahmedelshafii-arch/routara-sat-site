-- 004_inquiry_student_context.sql
--
-- Independent Routara SAT inquiry intake: parent/guardian inquiry records with
-- the consent context that was shown to them, plus an append-only audit trail.
--
-- Apply this only to the separate intake Supabase project, never to the private
-- owner dashboard project. The file is written to be safe to run once on a
-- fresh project; it does not drop or alter anything that already exists.
--
-- Access model: Row Level Security is enabled and no policy is created for
-- `anon` or `authenticated`. Only the service role (used by the intake server)
-- can read or write. The public site never talks to Supabase directly.

create extension if not exists "pgcrypto";

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- The minimum fields the public form collects.
  parent_name text not null check (char_length(parent_name) between 2 and 80),
  preferred_contact_method text not null check (preferred_contact_method in ('email', 'whatsapp')),
  email text check (email is null or char_length(email) <= 254),
  whatsapp text check (whatsapp is null or char_length(whatsapp) <= 24),
  student_grade text not null check (student_grade in ('grade10', 'grade11', 'grade12', 'other')),
  target_score_band text not null check (target_score_band in ('not-sure', '800-999', '1000-1199', '1200-1399', '1400-plus')),
  intended_test_window text check (intended_test_window is null or intended_test_window in ('december2026', 'spring2027', 'later')),

  -- Consent context, recorded at the moment of submission.
  consent_to_contact boolean not null default false,
  privacy_notice_version text not null check (privacy_notice_version ~ '^\d{4}-\d{2}$'),

  -- Intake provenance.
  source text not null default 'public-site',
  status text not null default 'new' check (status in ('new', 'contacted', 'enrolled', 'closed', 'spam')),
  turnstile_outcome text check (turnstile_outcome is null or turnstile_outcome in ('passed', 'failed')),
  turnstile_hostname text,
  request_fingerprint text,

  constraint inquiries_contact_present check (
    (preferred_contact_method = 'email' and email is not null)
    or (preferred_contact_method = 'whatsapp' and whatsapp is not null)
  ),
  constraint inquiries_consent_recorded check (consent_to_contact is true)
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status, created_at desc);
create index if not exists inquiries_fingerprint_idx on public.inquiries (request_fingerprint, created_at desc);

create table if not exists public.inquiry_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  inquiry_id uuid not null references public.inquiries (id) on delete cascade,
  event text not null check (event in ('submitted', 'viewed', 'contacted', 'status_changed', 'note')),
  actor text not null default 'intake-server',
  ip_hash text,
  user_agent_hash text,
  detail jsonb
);

create index if not exists inquiry_events_inquiry_idx on public.inquiry_events (inquiry_id, created_at);

-- Keep updated_at honest without giving the client any say over it.
create or replace function public.touch_inquiries_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists inquiries_touch_updated_at on public.inquiries;
create trigger inquiries_touch_updated_at
  before update on public.inquiries
  for each row execute function public.touch_inquiries_updated_at();

alter table public.inquiries enable row level security;
alter table public.inquiry_events enable row level security;

revoke all on public.inquiries from anon, authenticated;
revoke all on public.inquiry_events from anon, authenticated;

comment on table public.inquiries is 'Parent/guardian inquiries submitted from the public Routara SAT site. Service-role access only.';
comment on table public.inquiry_events is 'Append-only audit trail for inquiry handling. Contains no message bodies and no raw IP addresses.';

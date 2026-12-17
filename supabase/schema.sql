-- supabase/schema.sql -- PostgreSQL schema for HACK@HUSTLY Team-Up Card & Pool 2.0
-- Run once in Supabase Dashboard -> SQL Editor -> Run.
-- The app auto-seeds 15 synthetic demo teams on first GET /api/teams when `teams` is empty.

create table if not exists public.teams (
  id text primary key,
  slug text not null unique,
  name text not null,
  competition text not null default 'HACK@HUSTLY 2026',
  current_team_summary text not null,
  current_members integer not null check (current_members >= 1),
  max_members integer not null check (max_members in (2, 3)),
  missing_roles text[] not null default '{}',
  required_skills text[] not null default '{}',
  commitment text not null check (commitment in ('Tryhard', 'Trải nghiệm')),
  screening_questions text[] not null default '{}',
  note text,
  social_caption text,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id text primary key,
  team_slug text not null references public.teams(slug) on delete cascade,
  applicant_name text not null,
  applicant_contact text not null,
  applicant_role text not null,
  answers text[] not null default '{}',
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected', 'closed')),
  ai_fit jsonb,
  submitted_at timestamptz not null default now()
);

create index if not exists idx_applications_team_slug on public.applications(team_slug);
create index if not exists idx_teams_created_at on public.teams(created_at desc);

create table if not exists public.pool_settings (
  key text primary key,
  registration_open boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.pool_settings (key, registration_open)
values ('default', true)
on conflict (key) do nothing;

-- Grant table privileges for Supabase publishable/anon keys
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.teams, public.applications, public.pool_settings to anon, authenticated;

-- Enable RLS with open demo policies for hackathon prototype
alter table public.teams enable row level security;
alter table public.applications enable row level security;
alter table public.pool_settings enable row level security;

drop policy if exists "demo_teams_all" on public.teams;
create policy "demo_teams_all" on public.teams
  for all using (true) with check (true);

drop policy if exists "demo_applications_all" on public.applications;
create policy "demo_applications_all" on public.applications
  for all using (true) with check (true);

drop policy if exists "demo_pool_settings_all" on public.pool_settings;
create policy "demo_pool_settings_all" on public.pool_settings
  for all using (true) with check (true);

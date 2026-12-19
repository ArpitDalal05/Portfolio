-- Arpit Dalal Portfolio — Initial Schema & Strict RLS
-- Follows supabase-postgres-best-practices: RLS on every table, (select auth.uid()) caching, locked search_path.

create extension if not exists pgcrypto;

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Single-admin table
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create policy "admin_users_self_read"
  on public.admin_users for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  summary text not null,
  category text not null check (category in ('design', 'fullstack', 'systems', 'experiment')),
  role text not null,
  year int not null check (year >= 2015),
  accent_hex text not null default '#FF5A26' check (accent_hex ~ '^#[0-9A-Fa-f]{6}$'),
  cover_url text,
  cover_alt text not null default '',
  live_url text,
  github_repo text,
  outcome_metric text not null default '',
  tech_stack jsonb not null default '[]'::jsonb,
  case_study_blocks jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order int not null default 0,
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_projects_pub_featured on public.projects (is_published, is_featured, sort_order);
create index if not exists idx_projects_category on public.projects (category) where is_published = true;
alter table public.projects enable row level security;

create policy "projects_public_read"
  on public.projects for select
  to anon, authenticated
  using (is_published = true or exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

create policy "projects_admin_write"
  on public.projects for all
  to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

create trigger projects_updated_at before update on public.projects
  for each row execute function public.handle_updated_at();

-- Skill pillars (Rotary dial)
create table if not exists public.skill_pillars (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  label text not null,
  level_score int not null check (level_score between 0 and 100),
  project_count int not null default 0,
  accent_hex text not null default '#1E90FF' check (accent_hex ~ '^#[0-9A-Fa-f]{6}$'),
  tools jsonb not null default '[]'::jsonb,
  description text not null default '',
  sort_order int not null default 0
);
alter table public.skill_pillars enable row level security;

create policy "skills_public_read" on public.skill_pillars for select to anon, authenticated using (true);
create policy "skills_admin_write" on public.skill_pillars for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Now Building (Signal Deck)
create table if not exists public.now_items (
  id uuid primary key default gen_random_uuid(),
  slot_type text not null check (slot_type in ('building', 'learning', 'listening')),
  title text not null,
  subtitle text not null default '',
  cover_url text,
  link_url text not null,
  progress_pct int not null default 0 check (progress_pct between 0 and 100),
  accent_hex text not null default '#34D399' check (accent_hex ~ '^#[0-9A-Fa-f]{6}$'),
  is_active boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);
create index if not exists idx_now_active on public.now_items (sort_order) where is_active = true;
alter table public.now_items enable row level security;

create policy "now_public_read" on public.now_items for select to anon, authenticated
  using (is_active = true or exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "now_admin_write" on public.now_items for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Contact messages (NO direct anon access; insert via server action service_role only)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  project_type text not null,
  budget_range text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  ip_hash text,
  created_at timestamptz not null default now()
);
create index if not exists idx_contact_ip_recent on public.contact_messages (ip_hash, created_at desc);
create index if not exists idx_contact_status on public.contact_messages (status, created_at desc);
alter table public.contact_messages enable row level security;

create policy "contact_admin_all" on public.contact_messages for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Singleton GitHub stats cache
create table if not exists public.github_stats_cache (
  id int primary key default 1 check (id = 1),
  total_commits_year int not null default 0,
  public_repos int not null default 0,
  total_stars int not null default 0,
  contribution_weeks jsonb not null default '[]'::jsonb,
  pinned_repos jsonb not null default '[]'::jsonb,
  latest_sha text not null default '',
  synced_at timestamptz not null default now()
);
alter table public.github_stats_cache enable row level security;
create policy "gh_public_read" on public.github_stats_cache for select to anon, authenticated using (true);
create policy "gh_admin_write" on public.github_stats_cache for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Singleton site settings
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  owner_name text not null,
  monogram text not null,
  hero_left_label text not null,
  hero_right_label text not null,
  availability_status text not null check (availability_status in ('open', 'limited', 'booked')),
  availability_label text not null,
  location_label text not null,
  timezone text not null default 'Asia/Kolkata',
  email text not null,
  resume_url text not null,
  social_links jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.site_settings enable row level security;
create policy "settings_public_read" on public.site_settings for select to anon, authenticated using (true);
create policy "settings_admin_write" on public.site_settings for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));

-- Safe anonymous view counter RPC
create or replace function public.increment_project_view(p_slug text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.projects
     set view_count = view_count + 1
   where slug = p_slug
     and is_published = true;
end;
$$;
revoke all on function public.increment_project_view(text) from public;
grant execute on function public.increment_project_view(text) to anon, authenticated;

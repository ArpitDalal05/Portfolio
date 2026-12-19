# DATABASE.md — Supabase Schema, RLS, Storage & Edge Functions

> Written following **`supabase-postgres-best-practices`**: strict RLS from day one, `(select auth.jwt())` caching idiom, indexed lookups, locked `search_path` on `SECURITY DEFINER` functions, and zero direct `anon` writes.

---

## 1. Entity-Relationship Diagram

```mermaid
erDiagram
  PROJECTS {
    uuid id PK
    text slug UK
    text title
    text subtitle
    text summary
    text category "design | fullstack | systems | experiment"
    text role
    int year
    text accent_hex "#FF5A26"
    text cover_url
    text cover_alt
    text live_url
    text github_repo "owner/repo"
    text outcome_metric "e.g. -42% LCP"
    jsonb tech_stack "string[]"
    jsonb case_study_blocks "Block[]"
    boolean is_featured
    boolean is_published
    int sort_order
    int view_count
    timestamptz created_at
    timestamptz updated_at
  }

  SKILL_PILLARS {
    uuid id PK
    text slug UK
    text label
    int level_score "0-100"
    int project_count
    text accent_hex
    jsonb tools "string[]"
    text description
    int sort_order
  }

  NOW_ITEMS {
    uuid id PK
    text slot_type "building | learning | listening"
    text title
    text subtitle
    text cover_url
    text link_url
    int progress_pct "0-100"
    text accent_hex
    boolean is_active
    int sort_order
    timestamptz updated_at
  }

  ARTICLES {
    uuid id PK
    text slug UK
    text title
    text excerpt
    text body_mdx
    text cover_url
    text accent_hex
    int read_time_min
    boolean is_published
    timestamptz published_at
    timestamptz updated_at
  }

  TESTIMONIALS {
    uuid id PK
    text author_name
    text author_role
    text company
    text avatar_url
    text quote
    boolean is_published
    int sort_order
  }

  CONTACT_MESSAGES {
    uuid id PK
    text sender_name
    text sender_email
    text project_type
    text budget_range
    text message
    text status "new | read | replied | archived"
    text ip_hash
    timestamptz created_at
  }

  GITHUB_STATS_CACHE {
    int id PK "check (id = 1)"
    int total_commits_year
    int public_repos
    int total_stars
    jsonb contribution_weeks
    jsonb pinned_repos
    text latest_sha
    timestamptz synced_at
  }

  SITE_SETTINGS {
    int id PK "check (id = 1)"
    text owner_name
    text monogram
    text hero_left_label
    text hero_right_label
    text availability_status "open | limited | booked"
    text availability_label
    text location_label
    text timezone
    text email
    jsonb social_links
    timestamptz updated_at
  }

  PROJECTS ||--o| NOW_ITEMS : "optional spotlight"
```

---

## 2. Core DDL Specification (Phase 1 Migration Blueprint)

*Note: Applied via Supabase MCP `apply_migration` in Phase 1 — **do not run yet**.*

### Helper: Auto `updated_at` Trigger & Admin Check
```sql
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

-- Single-admin table (safer & cleaner than hardcoding emails in every policy)
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admin_users enable row level security;

create policy "admin_users_self_read"
  on public.admin_users for select
  to authenticated
  using ((select auth.uid()) = user_id);
```

### Primary Tables & Indexes
- **`projects`**: `CHECK` constraints on `category`, `accent_hex ~ '^#[0-9A-Fa-f]{6}$'`, `year >= 2015`.
  - Indexes: `idx_projects_published_featured (is_published, is_featured, sort_order)`, `idx_projects_category (category) where is_published = true`.
- **`skill_pillars`**: `CHECK (level_score between 0 and 100)`. Index on `(sort_order)`.
- **`now_items`**: `CHECK (slot_type in ('building','learning','listening'))`, `CHECK (progress_pct between 0 and 100)`. Partial index `where is_active = true`.
- **`articles`**: `unique(slug)`. Partial index `(published_at desc) where is_published = true`.
- **`testimonials`**: Partial index `(sort_order) where is_published = true`.
- **`contact_messages`**: `CHECK (status in ('new','read','replied','archived'))`. Index `(ip_hash, created_at desc)` for fast Server Action rate-limit checks + index `(status, created_at desc)` for `/admin` inbox.
- **`github_stats_cache`**: Singleton enforced with `id int primary key default 1 check (id = 1)`.
- **`site_settings`**: Singleton enforced with `id int primary key default 1 check (id = 1)`.

---

## 3. Row Level Security (RLS) Policy Matrix

| Table | `anon` (Public) | `authenticated` (Admin in `admin_users`) | Notes |
| :--- | :--- | :--- | :--- |
| `projects` | `SELECT` where `is_published = true` | `ALL` | Unpublished drafts never leak |
| `articles` | `SELECT` where `is_published = true` | `ALL` | Drafts strictly private |
| `testimonials` | `SELECT` where `is_published = true` | `ALL` | Easy toggle off/on |
| `now_items` | `SELECT` where `is_active = true` | `ALL` | Keeps Signal Deck fresh |
| `skill_pillars` | `SELECT` (`true`) | `ALL` | Drives Rotary Dial |
| `github_stats_cache` | `SELECT` (`true`) | `ALL` | Updated by service role / Edge Function |
| `site_settings` | `SELECT` (`true`) | `ALL` | Availability, roles, socials |
| `contact_messages` | **DENY ALL** | `ALL` | Inserts strictly via Server Action (`service_role`) |
| `admin_users` | **DENY ALL** | `SELECT` own row only | Prevents listing/spoofing admins |

### Optimized Admin Policy Pattern (Avoids Per-Row Auth Evaluation)
```sql
create policy "projects_admin_all"
  on public.projects for all
  to authenticated
  using (exists (
    select 1 from public.admin_users a
    where a.user_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.admin_users a
    where a.user_id = (select auth.uid())
  ));
```

---

## 4. Safe RPCs & Triggers

### Anonymous Project View Counter (`SECURITY DEFINER`)
```sql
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
```
*Called from a cookie-throttled client/server check so refreshing rapidly doesn't inflate numbers.*

---

## 5. Supabase Storage Bucket: `media`

- **Visibility:** Public read, **admin-only** `INSERT` / `UPDATE` / `DELETE` (policy checks `admin_users`).
- **Allowed MIME Types:** `image/webp`, `image/avif`, `image/png`, `image/jpeg`, `video/mp4`, `audio/mpeg` (optional ambient loop).
- **Max File Size:** `5 MB` images · `15 MB` short MP4 loops · `2 MB` audio loop.
- **Folder Convention:**
  - `media/hero/craft-portrait.webp`
  - `media/hero/systems-portrait.webp`
  - `media/projects/<slug>/cover.webp`
  - `media/projects/<slug>/<section-image>.webp`
  - `media/writing/<slug>/cover.webp`
  - `media/avatars/<name>.webp`
  - `media/audio/ambient-loop.mp3` *(optional)*

---

## 6. Edge Functions & Scheduled Jobs

| Function Name | Trigger | Secrets Needed | Purpose |
| :--- | :--- | :--- | :--- |
| **`sync-github-stats`** | `pg_cron` every `6 hours` + manual `/admin` POST | `GITHUB_TOKEN`, `GITHUB_USERNAME`, `SUPABASE_SERVICE_ROLE_KEY` | Fetches GraphQL snapshot → upserts `github_stats_cache` |
| **`notify-contact`** *(optional alt to Server Action Resend call)* | DB Webhook on `contact_messages` INSERT | `RESEND_API_KEY`, `ADMIN_EMAIL` | Decoupled reliable email delivery with retry |
| **DB Webhook → `/api/revalidate`** | `INSERT / UPDATE / DELETE` on `projects`, `now_items`, `skill_pillars`, `articles`, `testimonials`, `site_settings`, `github_stats_cache` | `REVALIDATE_HMAC_SECRET` | Purges exact Next.js ISR cache tags instantly |

---

## 7. `case_study_blocks` JSONB Schema (Ordered Editorial Story)

Each element in `projects.case_study_blocks` validates against a Zod discriminated union:
- `{ type: "prose", heading?: string, body: string }`
- `{ type: "metrics_grid", items: { label: string, value: string, note?: string }[] }`
- `{ type: "split_image", leftUrl: string, rightUrl: string, caption?: string }`
- `{ type: "media_full", url: string, alt: string, caption?: string, aspect?: "16/10" | "16/9" | "4/3" }`
- `{ type: "code_highlight", language: string, filename?: string, code: string }`
- `{ type: "callout", tone: "craft" | "systems" | "live", title: string, body: string }`
- `{ type: "quote", text: string, author?: string }`

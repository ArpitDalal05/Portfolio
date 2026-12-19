import {
  SEED_CERTIFICATIONS,
  SEED_EXPERIENCE,
  SEED_GITHUB_STATS,
  SEED_NOW_ITEMS,
  SEED_PROJECTS,
  SEED_PUBLICATIONS,
  SEED_SETTINGS,
  SEED_SKILL_PILLARS,
} from '@/data/seed';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import type {
  GitHubStatsRecord,
  NowItemRecord,
  ProjectCategory,
  ProjectRecord,
  SiteSettingsRecord,
  SkillPillarRecord,
} from '@/types/portfolio';

export async function getSiteSettings(): Promise<SiteSettingsRecord> {
  if (!isSupabaseConfigured()) return SEED_SETTINGS;
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_SETTINGS;
    const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
    if (error || !data) return SEED_SETTINGS;
    return {
      ...SEED_SETTINGS,
      ...data,
      social_links: data.social_links ?? SEED_SETTINGS.social_links,
    };
  } catch {
    return SEED_SETTINGS;
  }
}

export async function getAllProjects(category?: string): Promise<ProjectRecord[]> {
  const validCats: ProjectCategory[] = ['design', 'fullstack', 'systems', 'experiment'];
  const catFilter = category && validCats.includes(category as ProjectCategory) ? (category as ProjectCategory) : null;

  if (!isSupabaseConfigured()) {
    return catFilter ? SEED_PROJECTS.filter((p) => p.category === catFilter) : SEED_PROJECTS;
  }
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_PROJECTS;
    let query = supabase
      .from('projects')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    if (catFilter) query = query.eq('category', catFilter);
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return catFilter ? SEED_PROJECTS.filter((p) => p.category === catFilter) : SEED_PROJECTS;
    }
    return data as ProjectRecord[];
  } catch {
    return catFilter ? SEED_PROJECTS.filter((p) => p.category === catFilter) : SEED_PROJECTS;
  }
}

export async function getFeaturedProjects(): Promise<ProjectRecord[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.is_featured);
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getNowItems(): Promise<NowItemRecord[]> {
  if (!isSupabaseConfigured()) return SEED_NOW_ITEMS;
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_NOW_ITEMS;
    const { data, error } = await supabase
      .from('now_items')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_NOW_ITEMS;
    return data as NowItemRecord[];
  } catch {
    return SEED_NOW_ITEMS;
  }
}

export async function getSkillPillars(): Promise<SkillPillarRecord[]> {
  if (!isSupabaseConfigured()) return SEED_SKILL_PILLARS;
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_SKILL_PILLARS;
    const { data, error } = await supabase.from('skill_pillars').select('*').order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_SKILL_PILLARS;
    return data as SkillPillarRecord[];
  } catch {
    return SEED_SKILL_PILLARS;
  }
}

export async function getGithubStats(): Promise<GitHubStatsRecord> {
  if (!isSupabaseConfigured()) return SEED_GITHUB_STATS;
  try {
    const supabase = await createServerSupabase();
    if (!supabase) return SEED_GITHUB_STATS;
    const { data, error } = await supabase.from('github_stats_cache').select('*').eq('id', 1).maybeSingle();
    if (error || !data) return SEED_GITHUB_STATS;
    return {
      total_commits_year: data.total_commits_year,
      public_repos: data.public_repos,
      total_stars: data.total_stars,
      contribution_weeks: data.contribution_weeks ?? SEED_GITHUB_STATS.contribution_weeks,
      pinned_repos: data.pinned_repos ?? SEED_GITHUB_STATS.pinned_repos,
      latest_sha: data.latest_sha ?? SEED_GITHUB_STATS.latest_sha,
      synced_at: data.synced_at ?? SEED_GITHUB_STATS.synced_at,
      is_live: true,
    };
  } catch {
    return SEED_GITHUB_STATS;
  }
}

export function getPublications() {
  return SEED_PUBLICATIONS;
}

export function getExperience() {
  return SEED_EXPERIENCE;
}

export function getCertifications() {
  return SEED_CERTIFICATIONS;
}

import { unstable_cache } from 'next/cache';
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
import {
  normalizeGithubStats,
  normalizeProject,
  normalizeSkillPillar,
} from '@/lib/queries/normalize';
import type {
  GitHubStatsRecord,
  NowItemRecord,
  ProjectCategory,
  ProjectRecord,
  SiteSettingsRecord,
  SkillPillarRecord,
} from '@/types/portfolio';

const VALID_CATEGORIES: ProjectCategory[] = ['design', 'fullstack', 'systems', 'experiment'];

async function fetchSiteSettings(): Promise<SiteSettingsRecord> {
  if (!isSupabaseConfigured()) return SEED_SETTINGS;
  try {
    const supabase = createServerSupabase();
    if (!supabase) return SEED_SETTINGS;
    const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
    if (error || !data) return SEED_SETTINGS;
    return {
      ...SEED_SETTINGS,
      ...data,
      social_links: {
        github: data.social_links?.github ?? SEED_SETTINGS.social_links.github,
        linkedin: data.social_links?.linkedin ?? SEED_SETTINGS.social_links.linkedin,
      },
    };
  } catch {
    return SEED_SETTINGS;
  }
}

async function fetchAllProjects(category?: string): Promise<ProjectRecord[]> {
  const catFilter =
    category && VALID_CATEGORIES.includes(category as ProjectCategory)
      ? (category as ProjectCategory)
      : null;

  if (!isSupabaseConfigured()) {
    return SEED_PROJECTS.filter((p) => !catFilter || p.category === catFilter).map(normalizeProject);
  }
  try {
    const supabase = createServerSupabase();
    if (!supabase) return SEED_PROJECTS.map(normalizeProject);
    let query = supabase
      .from('projects')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });
    if (catFilter) query = query.eq('category', catFilter);
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return SEED_PROJECTS.filter((p) => !catFilter || p.category === catFilter).map(normalizeProject);
    }
    return (data as Partial<ProjectRecord>[]).map(normalizeProject);
  } catch {
    return SEED_PROJECTS.filter((p) => !catFilter || p.category === catFilter).map(normalizeProject);
  }
}

async function fetchNowItems(): Promise<NowItemRecord[]> {
  if (!isSupabaseConfigured()) return SEED_NOW_ITEMS;
  try {
    const supabase = createServerSupabase();
    if (!supabase) return SEED_NOW_ITEMS;
    const { data, error } = await supabase
      .from('now_items')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_NOW_ITEMS;
    return (data as NowItemRecord[]).map((item) => ({
      ...item,
      accent_hex: typeof item.accent_hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(item.accent_hex)
        ? item.accent_hex
        : '#34D399',
      progress_pct: Math.min(100, Math.max(0, Number(item.progress_pct) || 0)),
    }));
  } catch {
    return SEED_NOW_ITEMS;
  }
}

async function fetchSkillPillars(): Promise<SkillPillarRecord[]> {
  if (!isSupabaseConfigured()) return SEED_SKILL_PILLARS;
  try {
    const supabase = createServerSupabase();
    if (!supabase) return SEED_SKILL_PILLARS;
    const { data, error } = await supabase
      .from('skill_pillars')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_SKILL_PILLARS;
    return (data as Partial<SkillPillarRecord>[]).map((row, i) =>
      normalizeSkillPillar(row, SEED_SKILL_PILLARS[i] ?? SEED_SKILL_PILLARS[0]),
    );
  } catch {
    return SEED_SKILL_PILLARS;
  }
}

async function fetchGithubStats(): Promise<GitHubStatsRecord> {
  if (!isSupabaseConfigured()) return SEED_GITHUB_STATS;
  try {
    const supabase = createServerSupabase();
    if (!supabase) return SEED_GITHUB_STATS;
    const { data, error } = await supabase.from('github_stats_cache').select('*').eq('id', 1).maybeSingle();
    if (error || !data) return SEED_GITHUB_STATS;
    return normalizeGithubStats(data as Partial<GitHubStatsRecord>, SEED_GITHUB_STATS);
  } catch {
    return SEED_GITHUB_STATS;
  }
}

const CACHE_REVALIDATE = 3600;

export const getSiteSettings = unstable_cache(fetchSiteSettings, ['site-settings'], {
  tags: ['settings'],
  revalidate: CACHE_REVALIDATE,
});

export const getAllProjects = unstable_cache(fetchAllProjects, ['all-projects'], {
  tags: ['projects'],
  revalidate: CACHE_REVALIDATE,
});

export const getNowItems = unstable_cache(fetchNowItems, ['now-items'], {
  tags: ['now'],
  revalidate: CACHE_REVALIDATE,
});

export const getSkillPillars = unstable_cache(fetchSkillPillars, ['skill-pillars'], {
  tags: ['skills'],
  revalidate: CACHE_REVALIDATE,
});

export const getGithubStats = unstable_cache(fetchGithubStats, ['github-stats'], {
  tags: ['github'],
  revalidate: CACHE_REVALIDATE,
});

export async function getFeaturedProjects(): Promise<ProjectRecord[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.is_featured);
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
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

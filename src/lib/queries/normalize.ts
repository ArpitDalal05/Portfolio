import type {
  GitHubStatsRecord,
  ProjectCategory,
  ProjectRecord,
  SkillPillarRecord,
} from '@/types/portfolio';

const HEX = /^#[0-9a-fA-F]{6}$/;
const CATEGORIES: ProjectCategory[] = ['design', 'fullstack', 'systems', 'experiment'];

function str(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function num(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function arr<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function hex(value: unknown, fallback: string): string {
  const candidate = str(value);
  return HEX.test(candidate) ? candidate : fallback;
}

export function normalizeProject(row: Partial<ProjectRecord>): ProjectRecord {
  const category = CATEGORIES.includes(row.category as ProjectCategory)
    ? (row.category as ProjectCategory)
    : 'experiment';
  const repo = str(row.github_repo).replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/^\/+/, '');

  return {
    ...(row as ProjectRecord),
    id: str(row.id, str(row.slug)),
    slug: str(row.slug),
    title: str(row.title, 'Untitled Project'),
    subtitle: str(row.subtitle),
    summary: str(row.summary),
    category,
    role: str(row.role),
    year: num(row.year, new Date().getFullYear()),
    accent_hex: hex(row.accent_hex, '#FF5A26'),
    cover_url: typeof row.cover_url === 'string' && row.cover_url ? row.cover_url : null,
    cover_alt: str(row.cover_alt),
    live_url: typeof row.live_url === 'string' && row.live_url ? row.live_url : null,
    github_repo: repo || null,
    outcome_metric: str(row.outcome_metric),
    tech_stack: arr<string>(row.tech_stack).filter((t): t is string => typeof t === 'string'),
    case_study_blocks: arr(row.case_study_blocks),
    is_featured: Boolean(row.is_featured),
    is_published: row.is_published !== false,
    sort_order: num(row.sort_order),
    view_count: num(row.view_count),
  };
}

export function normalizeSkillPillar(
  row: Partial<SkillPillarRecord>,
  fallback: SkillPillarRecord,
): SkillPillarRecord {
  return {
    ...(row as SkillPillarRecord),
    id: str(row.id, fallback.id),
    slug: str(row.slug, fallback.slug),
    label: str(row.label, fallback.label),
    level_score: Math.min(100, Math.max(0, num(row.level_score, fallback.level_score))),
    project_count: Math.max(0, num(row.project_count, fallback.project_count)),
    accent_hex: hex(row.accent_hex, fallback.accent_hex),
    tools: arr<string>(row.tools).filter((t): t is string => typeof t === 'string'),
    description: str(row.description, fallback.description),
    sort_order: num(row.sort_order, fallback.sort_order),
  };
}

export function normalizeGithubStats(
  row: Partial<GitHubStatsRecord>,
  fallback: GitHubStatsRecord,
): GitHubStatsRecord {
  return {
    ...(row as GitHubStatsRecord),
    total_commits_year: Math.max(0, num(row.total_commits_year, fallback.total_commits_year)),
    public_repos: Math.max(0, num(row.public_repos, fallback.public_repos)),
    total_stars: Math.max(0, num(row.total_stars, fallback.total_stars)),
    contribution_weeks: arr<unknown>(row.contribution_weeks)
      .map((n) => num(n, 0))
      .filter((n) => n >= 0),
    pinned_repos: arr(row.pinned_repos),
    latest_sha: str(row.latest_sha, fallback.latest_sha),
    synced_at: str(row.synced_at, fallback.synced_at),
    is_live: true,
  };
}

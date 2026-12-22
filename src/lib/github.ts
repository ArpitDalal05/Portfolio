import type { GitHubStatsRecord, PinnedRepo } from '@/types/portfolio';

const LOGIN = process.env.GITHUB_USERNAME ?? 'ArpitDalal05';
const API = 'https://api.github.com';
const HEADERS = {
  'User-Agent': 'arpit-portfolio',
  Accept: 'application/vnd.github+json',
};

export const EMPTY_GITHUB_STATS: GitHubStatsRecord = {
  total_commits_year: 0,
  public_repos: 0,
  total_stars: 0,
  contribution_weeks: [],
  pinned_repos: [],
  latest_sha: '',
  synced_at: '',
};

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python: '#3572A5',
  Kotlin: '#A97BFF',
  Shell: '#89E051',
  Java: '#B07219',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Dockerfile: '#384D54',
};

type GhProfile = { public_repos?: number };
type GhRepo = {
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
};

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: HEADERS, cache: 'no-store' });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function getText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

/** Parse exact daily contribution counts from GitHub's public contributions calendar. */
export function parseContributionCalendar(html: string): {
  total: number;
  weeks: number[];
} {
  const headline = html.match(
    /<h2[^>]*id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s*contributions?\s*in the last year/i,
  );
  const total = headline ? Number(headline[1].replace(/,/g, '')) : 0;

  const cell =
    /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="\d+"[^>]*>[\s\S]*?<tool-tip[^>]*for="contribution-day-component-[^"]+"[^>]*>([^<]*)<\/tool-tip>/g;
  const byWeek = new Map<string, number>();

  for (const match of html.matchAll(cell)) {
    const date = new Date(`${match[1]}T00:00:00Z`);
    const countMatch = match[2].match(/^\s*([\d,]+)\s+contribution/i);
    const count = countMatch ? Number(countMatch[1].replace(/,/g, '')) : 0;
    const start = new Date(date.getTime() - date.getUTCDay() * 86_400_000)
      .toISOString()
      .slice(0, 10);
    byWeek.set(start, (byWeek.get(start) ?? 0) + count);
  }

  const weeks = [...byWeek.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-24)
    .map(([, sum]) => sum);

  return { total, weeks };
}

export function mapPinnedRepos(repos: GhRepo[]): PinnedRepo[] {
  return repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      language_color: LANGUAGE_COLORS[r.language ?? ''] ?? '#888888',
      stars: r.stargazers_count,
      url: r.html_url,
      pushed_at: r.pushed_at,
    }));
}

/** Reads public GitHub profile, repos, contributions and HEAD SHA; cached by getGithubStats. */
export async function fetchGithubStats(): Promise<GitHubStatsRecord> {
  const [profile, repos, calendarHtml, commits] = await Promise.all([
    getJson<GhProfile>(`${API}/users/${LOGIN}`),
    getJson<GhRepo[]>(`${API}/users/${LOGIN}/repos?per_page=100&type=owner&sort=pushed`),
    getText(`https://github.com/users/${LOGIN}/contributions`),
    getJson<{ sha: string }[]>(`${API}/repos/${LOGIN}/Portfolio/commits?per_page=1`),
  ]);

  if (!profile && !repos && !calendarHtml) return EMPTY_GITHUB_STATS;

  const calendar = calendarHtml ? parseContributionCalendar(calendarHtml) : { total: 0, weeks: [] };
  const list = Array.isArray(repos) ? repos : [];

  return {
    total_commits_year: calendar.total,
    public_repos: profile?.public_repos ?? list.length,
    total_stars: list.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    contribution_weeks: calendar.weeks,
    pinned_repos: mapPinnedRepos(list),
    latest_sha: commits?.[0]?.sha ?? '',
    synced_at: new Date().toISOString(),
  };
}

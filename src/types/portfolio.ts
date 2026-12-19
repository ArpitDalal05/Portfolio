export type ProjectCategory = 'design' | 'fullstack' | 'systems' | 'experiment';

export type CaseStudyBlock =
  | { type: 'prose'; heading?: string; body: string }
  | { type: 'metrics_grid'; items: { label: string; value: string; note?: string }[] }
  | { type: 'media_full'; url: string; alt: string; caption?: string; aspect?: '16/10' | '16/9' | '4/3' }
  | { type: 'callout'; tone: 'craft' | 'systems' | 'live'; title: string; body: string }
  | { type: 'quote'; text: string; author?: string }
  | { type: 'code_highlight'; language: string; filename?: string; code: string };

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  role: string;
  year: number;
  accent_hex: string;
  cover_url: string | null;
  cover_alt: string;
  live_url: string | null;
  github_repo: string | null;
  outcome_metric: string;
  tech_stack: string[];
  case_study_blocks: CaseStudyBlock[];
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  view_count: number;
}

export interface SkillPillarRecord {
  id: string;
  slug: string;
  label: string;
  level_score: number;
  project_count: number;
  accent_hex: string;
  tools: string[];
  description: string;
  sort_order: number;
}

export interface NowItemRecord {
  id: string;
  slot_type: 'building' | 'learning' | 'listening';
  title: string;
  subtitle: string;
  cover_url: string | null;
  link_url: string;
  progress_pct: number;
  accent_hex: string;
  is_active: boolean;
  sort_order: number;
}

export interface PublicationRecord {
  id: string;
  title: string;
  venue: string;
  status: 'Published' | 'Accepted' | 'Under Review';
  date_label: string;
  url: string | null;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  org: string;
  location: string;
  bullets: string[];
}

export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  date_label: string;
}

export interface PinnedRepo {
  name: string;
  description: string | null;
  language: string | null;
  language_color: string;
  stars: number;
  url: string;
  pushed_at: string;
}

export interface GitHubStatsRecord {
  total_commits_year: number;
  public_repos: number;
  total_stars: number;
  contribution_weeks: number[];
  pinned_repos: PinnedRepo[];
  latest_sha: string;
  synced_at: string;
  is_live: boolean;
}

export interface SiteSettingsRecord {
  owner_name: string;
  monogram: string;
  hero_left_label: string;
  hero_right_label: string;
  availability_status: 'open' | 'limited' | 'booked';
  availability_label: string;
  location_label: string;
  timezone: string;
  email: string;
  resume_url: string;
  social_links: {
    github: string;
    linkedin: string;
  };
}

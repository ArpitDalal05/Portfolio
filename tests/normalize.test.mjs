import test from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizeGithubStats,
  normalizeProject,
  normalizeSkillPillar,
} from '../src/lib/queries/normalize.ts';

test('normalizeProject coerces null arrays, bad hex, and full GitHub URLs', () => {
  const p = normalizeProject({
    id: 'p1',
    slug: 'p1',
    title: 'Example',
    accent_hex: 'not-a-hex',
    github_repo: 'https://github.com/ArpitDalal05/example',
    tech_stack: null,
    case_study_blocks: null,
    year: Number.NaN,
    sort_order: undefined,
  });

  assert.equal(p.accent_hex, '#FF5A26');
  assert.equal(p.github_repo, 'ArpitDalal05/example');
  assert.deepEqual(p.tech_stack, []);
  assert.deepEqual(p.case_study_blocks, []);
  assert.equal(Number.isFinite(p.year), true);
  assert.equal(p.sort_order, 0);
  assert.equal(p.is_featured, false);
});

test('normalizeProject preserves valid data and unknown category falls back', () => {
  const p = normalizeProject({
    id: 'p2',
    slug: 'p2',
    category: 'systems',
    accent_hex: '#1E90FF',
    tech_stack: ['Kotlin', 42],
    is_featured: true,
  });

  assert.equal(p.category, 'systems');
  assert.equal(p.accent_hex, '#1E90FF');
  assert.deepEqual(p.tech_stack, ['Kotlin']);
  assert.equal(p.is_featured, true);
  assert.equal(normalizeProject({ category: 'bogus' }).category, 'experiment');
});

test('normalizeSkillPillar clamps level_score and coerces tools', () => {
  const fallback = {
    id: 's1',
    slug: 's1',
    label: 'AI & ML',
    level_score: 80,
    project_count: 3,
    accent_hex: '#1E90FF',
    tools: ['Python'],
    description: 'desc',
    sort_order: 1,
  };

  assert.equal(normalizeSkillPillar({ level_score: 999, tools: null }, fallback).level_score, 100);
  assert.equal(normalizeSkillPillar({ level_score: -10 }, fallback).level_score, 0);
  assert.deepEqual(normalizeSkillPillar({ tools: null }, fallback).tools, []);
  assert.equal(normalizeSkillPillar({ label: null }, fallback).label, 'AI & ML');
});

test('normalizeGithubStats coerces week counts and repo arrays', () => {
  const fallback = {
    total_commits_year: 100,
    public_repos: 10,
    total_stars: 20,
    contribution_weeks: [1, 2],
    pinned_repos: [],
    latest_sha: 'abc123',
    synced_at: '2026-01-01',
    is_live: false,
  };

  const result = normalizeGithubStats(
    { contribution_weeks: [3, null, 'x', 4], pinned_repos: null, total_stars: undefined },
    fallback,
  );
  assert.deepEqual(result.contribution_weeks, [3, 0, 0, 4]);
  assert.deepEqual(result.pinned_repos, []);
  assert.equal(result.total_stars, 20);
  assert.equal(result.is_live, true);
});

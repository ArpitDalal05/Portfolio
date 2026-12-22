'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, LayoutGrid, List, Search } from 'lucide-react';
import { ProjectVisualSlab } from './FeaturedWorksList';
import { usePortfolioUI } from '@/components/layout/PortfolioProviders';
import { pad2 } from '@/lib/utils';
import type { ProjectCategory, ProjectRecord } from '@/types/portfolio';

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'systems', label: 'Systems & AI' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'experiment', label: 'Experiments' },
];

export function WorkArchiveClient({ projects }: { projects: ProjectRecord[] }) {
  const { setAmbientHex } = usePortfolioUI();
  const [cat, setCat] = useState<'all' | ProjectCategory>('all');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = cat === 'all' || p.category === cat;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.tech_stack ?? []).some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [projects, cat, query]);

  return (
    <div>
      {/* Filter & View Bar */}
      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((item) => {
            const active = cat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCat(item.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0B0D10] font-semibold'
                    : 'surface-glass-chip text-[#A7B0BE] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-60">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#747F91]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack or title…"
              aria-label="Filter projects"
              className="surface-telemetry-inset h-10 w-full rounded-full pl-9 pr-4 text-xs text-white placeholder:text-[#747F91] focus:border-white/30 focus:outline-none"
            />
          </div>
          <div className="inline-flex rounded-full border border-white/10 bg-[#151920] p-1">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-label="Grid view"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full cursor-pointer ${
                view === 'grid' ? 'bg-white text-[#0B0D10]' : 'text-[#A7B0BE] hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView('index')}
              aria-label="Index list view"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full cursor-pointer ${
                view === 'index' ? 'bg-white text-[#0B0D10]' : 'text-[#A7B0BE] hover:text-white'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <div className="surface-telemetry mt-12 rounded-[24px] p-12 text-center">
          <p className="font-heading text-xl font-medium text-white">No matching projects found</p>
          <p className="mt-2 text-sm text-[#A7B0BE]">Try clearing your search or switching categories.</p>
          <button
            type="button"
            onClick={() => {
              setCat('all');
              setQuery('');
            }}
            className="mt-5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0B0D10] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              onMouseEnter={() => setAmbientHex(project.accent_hex)}
              data-cursor="VIEW"
              className="group surface-telemetry block overflow-hidden rounded-[24px] p-4 transition-colors hover:border-white/20"
            >
              <ProjectVisualSlab project={project} />
              <div className="px-2 pt-5 pb-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-hud-label" style={{ color: project.accent_hex }}>
                    {project.category} · {project.year}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#747F91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <h2 className="mt-2 font-heading text-2xl font-semibold text-white">{project.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#A7B0BE]">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {filtered.map((project, i) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              onMouseEnter={() => setAmbientHex(project.accent_hex)}
              className="group flex flex-col gap-3 py-6 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-4"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-[#747F91]">{pad2(i + 1)}</span>
                <div>
                  <h2 className="font-heading text-xl font-semibold text-white group-hover:text-[#FF5A26] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-[#A7B0BE]">{project.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <span className="type-hud-label text-[#747F91]">{project.outcome_metric}</span>
                <span className="font-mono text-xs text-[#A7B0BE]">{project.year}</span>
                <ArrowUpRight className="h-4 w-4 text-[#747F91] group-hover:text-white" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

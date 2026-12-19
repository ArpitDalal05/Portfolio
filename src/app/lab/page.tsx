import type { Metadata } from 'next';
import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { getGithubStats } from '@/lib/queries/portfolio';
import { formatRelativeDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Lab & Open Source',
  description: 'GitHub repositories, experiments, and active builds from @ArpitDalal05.',
};

export const revalidate = 3600;

export default async function LabPage() {
  const gh = await getGithubStats();

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="type-hud-label text-[#1E90FF]">LAB / @ARPITDALAL05</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
            Repos &amp; Builds
          </h1>
        </div>
        <a
          href="https://github.com/ArpitDalal05"
          target="_blank"
          rel="noreferrer"
          className="surface-glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white hover:bg-white/15"
        >
          View All {gh.public_repos} Repos <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {gh.pinned_repos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group surface-telemetry flex flex-col justify-between rounded-[22px] p-6 transition-colors hover:border-white/25"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#A7B0BE]">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: repo.language_color }} />
                  {repo.language ?? 'Code'}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#747F91] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-semibold text-white">{repo.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B0BE]">
                {repo.description ?? 'Open-source engineering build.'}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between font-mono text-[11px] text-[#747F91]">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" /> {repo.stars}
              </span>
              <span>Updated {formatRelativeDate(repo.pushed_at)}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

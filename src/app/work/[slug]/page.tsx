import type { Metadata } from 'next';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getAllProjects, getProjectBySlug } from '@/lib/queries/portfolio';
import { ProjectVisualSlab } from '@/components/showcase/FeaturedWorksList';
import { Button } from '@/components/ui/Button';
import { RotatingStamp } from '@/components/ui/RotatingStamp';
import { hexToRgbTriplet } from '@/lib/utils';

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([getProjectBySlug(slug), getAllProjects()]);
  if (!project) notFound();

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <article
      className="relative mx-auto max-w-[1160px] px-5 pt-28 pb-24 sm:px-8 lg:px-12"
      style={{ '--ambient-rgb': hexToRgbTriplet(project.accent_hex) } as React.CSSProperties}
    >
      <Link
        href="/work"
        className="inline-flex items-center gap-2 type-hud-label text-[#A7B0BE] hover:text-white transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Work
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="type-hud-label" style={{ color: project.accent_hex }}>
            {project.category} · {project.year}
          </span>
          <span className="text-[#747F91]">·</span>
          <span className="type-hud-label text-[#747F91]">{project.role}</span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-[60ch] text-base sm:text-lg text-[#A7B0BE] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.live_url && (
            <Button variant="solid-white" size="md" asChild>
              <a href={project.live_url} target="_blank" rel="noreferrer">
                Visit Live Demo <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          )}
          {project.github_repo && (
            <Button variant="glass" size="md" asChild>
              <a href={`https://github.com/${project.github_repo}`} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" /> Source on GitHub
              </a>
            </Button>
          )}
        </div>
      </header>

      <div className="mt-10">
        <ProjectVisualSlab project={project} priority />
      </div>

      {/* Tech Stack Strip */}
      <div className="mt-8 flex flex-wrap gap-2">
        {project.tech_stack.map((t) => (
          <span
            key={t}
            className="rounded-lg border border-white/10 bg-[#151920] px-3 py-1.5 font-mono text-xs text-[#F4F5F7]"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Narrative Blocks */}
      <div className="mx-auto mt-14 max-w-[760px] space-y-10">
        {project.case_study_blocks.map((block, i) => {
          if (block.type === 'prose') {
            return (
              <section key={i}>
                {block.heading && (
                  <h2 className="font-heading text-2xl font-semibold text-white">{block.heading}</h2>
                )}
                <p className="mt-3 text-[15px] sm:text-base leading-[1.7] text-[#A7B0BE]">
                  {block.body}
                </p>
              </section>
            );
          }

          if (block.type === 'metrics_grid') {
            return (
              <div key={i} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {block.items.map((m) => (
                  <div key={m.label} className="surface-telemetry rounded-2xl p-4">
                    <p className="type-hud-label text-[#747F91]">{m.label}</p>
                    <p className="mt-2 font-heading text-xl font-semibold text-white tabular-nums">
                      {m.value}
                    </p>
                    {m.note && <p className="mt-1 text-xs text-[#A7B0BE]">{m.note}</p>}
                  </div>
                ))}
              </div>
            );
          }

          if (block.type === 'callout') {
            const accent =
              block.tone === 'systems' ? '#1E90FF' : block.tone === 'live' ? '#34D399' : '#FF5A26';
            return (
              <div
                key={i}
                className="surface-telemetry rounded-2xl border-l-2 p-6"
                style={{ borderLeftColor: accent }}
              >
                <p className="type-hud-label" style={{ color: accent }}>
                  {block.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E6EC]">{block.body}</p>
              </div>
            );
          }

          if (block.type === 'code_highlight') {
            return (
              <div key={i} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116]">
                {block.filename && (
                  <div className="border-b border-white/[0.08] px-4 py-2.5 font-mono text-[11px] text-[#747F91]">
                    {block.filename}
                  </div>
                )}
                <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E2E6EC]">
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          }

          if (block.type === 'media_full') {
            const aspect =
              block.aspect === '16/9'
                ? 'aspect-video'
                : block.aspect === '4/3'
                  ? 'aspect-[4/3]'
                  : 'aspect-[16/10]';
            return (
              <figure key={i}>
                <div className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116] ${aspect}`}>
                  <Image
                    src={block.url}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-2 text-center font-mono text-[11px] text-[#747F91]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote key={i} className="border-l-2 border-[#FF5A26]/60 pl-6">
                <p className="font-heading text-xl leading-relaxed text-white sm:text-2xl">
                  “{block.text}”
                </p>
                {block.author && (
                  <footer className="mt-3 type-hud-label text-[#747F91]">— {block.author}</footer>
                )}
              </blockquote>
            );
          }

          return null;
        })}
      </div>

      {/* Rotating Next Project Stamp */}
      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/[0.08] pt-14 sm:flex-row">
          <div>
            <p className="type-hud-label text-[#747F91]">NEXT CASE STUDY</p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="mt-2 block font-display text-3xl font-extrabold uppercase tracking-tight text-white hover:text-[#FF5A26] transition-colors sm:text-5xl"
            >
              {nextProject.title}
            </Link>
          </div>
          <RotatingStamp
            href={`/work/${nextProject.slug}`}
            direction="up"
            color={nextProject.accent_hex}
            label="NEXT CASE · VIEW PROJECT · "
          />
        </div>
      )}
    </article>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Github, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { usePortfolioUI } from '@/components/layout/PortfolioProviders';
import type { ProjectRecord } from '@/types/portfolio';

export function ProjectVisualSlab({
  project,
  priority = false,
}: {
  project: ProjectRecord;
  priority?: boolean;
}) {
  if (project.cover_url) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-white/12 bg-[#0B0D10]">
        <Image
          src={project.cover_url}
          alt={project.cover_alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="surface-telemetry relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[22px] p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: project.accent_hex }}
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
          <ShieldCheck className="h-3.5 w-3.5" />
          AES-256 Encrypted QR
        </span>
        <span className="font-mono text-xs text-[#747F91]">LIVE · VERCEL</span>
      </div>
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#747F91]">
          PAYLOAD / RETAIL TAG
        </p>
        <p className="mt-2 font-mono text-xs sm:text-sm text-[#34D399]/90 break-all">
          U2FsdGVkX19xK7mP8vQ2rT9bN4zH1wL6...
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {['Next.js', 'Supabase', 'Thermal Print'].map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#A7B0BE]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CinemaScreenCard({
  project,
  index,
  total,
}: {
  project: ProjectRecord;
  index: number;
  total: number;
}) {
  return (
    <div className="group flex h-screen w-screen items-center justify-center p-8 lg:p-16 xl:p-20">
      <div className="surface-telemetry relative grid w-full max-w-[1260px] items-center gap-8 overflow-hidden rounded-[28px] border border-white/14 p-6 lg:grid-cols-12 lg:gap-12 lg:p-10 shadow-[0_40px_120px_-25px_rgba(0,0,0,0.9)]">
        {/* Per-project subtle inner radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-24 opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(480px circle at 24% 48%, ${project.accent_hex}, transparent 68%)`,
          }}
        />

        <Link
          href={`/work/${project.slug}`}
          data-cursor="VIEW"
          className="relative block lg:col-span-7"
        >
          <ProjectVisualSlab project={project} priority={index === 0} />
        </Link>

        <div className="relative flex flex-col lg:col-span-5">
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs font-semibold tabular-nums"
              style={{ color: project.accent_hex }}
            >
              0{index + 1} / 0{total}
            </span>
            <span className="h-[1px] w-8 bg-white/15" />
            <span className="type-hud-label text-[#747F91]">
              {project.category} · {project.year}
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white lg:text-5xl">
            <Link href={`/work/${project.slug}`} className="hover:opacity-85 transition-opacity">
              {project.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#A7B0BE]">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-[#A7B0BE] lg:text-[15px]">
            {project.summary}
          </p>

          <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] text-[#F4F5F7]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent_hex }}
            />
            {project.outcome_metric}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech_stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/[0.08] bg-[#0E1116] px-2.5 py-1 text-xs text-[#A7B0BE]"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="solid-white" size="sm" asChild>
              <Link href={`/work/${project.slug}`}>
                Case Study <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            {project.github_repo && (
              <Button variant="glass" size="sm" asChild>
                <a
                  href={`https://github.com/${project.github_repo}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="h-3.5 w-3.5" /> Repo
                </a>
              </Button>
            )}
            {project.live_url && (
              <Button variant="glass" size="sm" asChild>
                <a href={project.live_url} target="_blank" rel="noreferrer">
                  Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Sticky Viewport Multi-Screen Camera Showcase (400vh Tall Scroll Track)
 * Three-step timeline across a 2x2 giant canvas:
 *   scale(1) [Screen A] -> scale(0.35) [Overview] -> translate(x,y) [Pan] -> scale(1) [Screen B]
 */
export function FeaturedWorksList({ projects }: { projects: ProjectRecord[] }) {
  const screens = projects.slice(0, 4);
  const trackRef = useRef<HTMLDivElement>(null);
  const { setAmbientHex, reducedMotion } = usePortfolioUI();
  const [stageLabel, setStageLabel] = useState(screens[0]?.title ?? 'Selected Work');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.4,
  });

  // 2x2 giant canvas (200vw x 200vh), positioned left: -50vw, top: -50vh, origin: center center
  // Stops: 0 (+50vw,+50vh), 1 (-50vw,+50vh), 2 (+50vw,-50vh), 3 (-50vw,-50vh), overview (0,0)
  const stops = [0, 0.08, 0.18, 0.24, 0.34, 0.42, 0.52, 0.57, 0.66, 0.74, 0.83, 0.87, 0.94, 1];
  const scale = useTransform(
    smooth,
    stops,
    [1, 1, 0.35, 0.35, 1, 1, 0.35, 0.35, 1, 1, 0.35, 0.35, 1, 1],
  );
  const x = useTransform(
    smooth,
    stops,
    ['50vw', '50vw', '0vw', '0vw', '-50vw', '-50vw', '0vw', '0vw', '50vw', '50vw', '0vw', '0vw', '-50vw', '-50vw'],
  );
  const y = useTransform(
    smooth,
    stops,
    ['50vh', '50vh', '0vh', '0vh', '50vh', '50vh', '0vh', '0vh', '-50vh', '-50vh', '0vh', '0vh', '-50vh', '-50vh'],
  );

  // Sync HUD label + ambient room glow to current camera stop
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const isOverview =
      (p > 0.14 && p < 0.28) || (p > 0.47 && p < 0.61) || (p > 0.79 && p < 0.9);
    if (isOverview) {
      setActiveIndex(-1);
      setStageLabel('Overview · 4 Systems');
      return;
    }
    const idx = p < 0.28 ? 0 : p < 0.61 ? 1 : p < 0.9 ? 2 : 3;
    if (idx !== activeIndex && screens[idx]) {
      setActiveIndex(idx);
      setStageLabel(screens[idx].title);
      setAmbientHex(screens[idx].accent_hex);
    }
  });

  const jumpToScreen = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const targets = [0.02, 0.38, 0.7, 0.98];
    const maxScroll = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + maxScroll * (targets[idx] ?? 0);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section id="selected-work" className="relative z-10">
      {/* Intro header leading straight into the cinema track */}
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 px-5 pt-20 pb-8 sm:flex-row sm:items-end sm:px-8 lg:px-12">
        <div>
          <p className="type-hud-label text-[#FF5A26]">SELECTED WORK · 2026</p>
          <h2 className="type-section-heading mt-3 text-[#F4F5F7]">
            Built to solve hard, real problems.
          </h2>
        </div>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 type-hud-label text-[#A7B0BE] hover:text-white transition-colors"
        >
          View All ({projects.length}) <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Desktop Cinema Sticky Multi-Screen Camera Track (height: 400vh) */}
      {!reducedMotion && (
        <div ref={trackRef} className="relative hidden md:block h-[400vh] w-full">
          <div className="sticky top-0 h-screen w-screen overflow-hidden">
            {/* Minimal floating stage HUD */}
            <div className="pointer-events-none fixed-none absolute inset-x-0 top-20 z-20 mx-auto flex max-w-[1360px] items-center justify-between px-8 lg:px-12">
              <div className="surface-glass-chip inline-flex items-center gap-3 rounded-full px-4 py-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor:
                      activeIndex >= 0 ? screens[activeIndex]?.accent_hex : '#FFFFFF',
                  }}
                />
                <span className="font-mono text-[11px] uppercase tracking-wider text-white">
                  {activeIndex >= 0 ? `0${activeIndex + 1} / 0${screens.length}` : 'GRID'} · {stageLabel}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0D10]/70 p-1 backdrop-blur-md">
                {screens.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToScreen(i)}
                    aria-label={`Jump to ${s.title}`}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      activeIndex === i
                        ? 'bg-white text-[#0B0D10] font-semibold'
                        : 'text-[#A7B0BE] hover:text-white'
                    }`}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Giant 2x2 Multi-Screen Canvas (200vw x 200vh) */}
            <motion.div
              style={{
                x,
                y,
                scale,
                transformOrigin: 'center center',
                left: '-50vw',
                top: '-50vh',
              }}
              className="absolute grid h-[200vh] w-[200vw] grid-cols-2 grid-rows-2 will-change-transform"
            >
              {screens.map((project, idx) => (
                <CinemaScreenCard
                  key={project.id}
                  project={project}
                  index={idx}
                  total={screens.length}
                />
              ))}
            </motion.div>

            {/* Bottom scroll-to-zoom progress hairline */}
            <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#747F91]">
                Scroll to zoom &amp; pan canvas
              </span>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  style={{ scaleX: smooth, transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#FF5A26]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean Mobile & Reduced-Motion Stacked Cards Fallback */}
      <div
        className={`mx-auto max-w-[1280px] space-y-12 px-5 pt-6 pb-20 sm:px-8 ${
          reducedMotion ? 'block' : 'md:hidden'
        }`}
      >
        {screens.map((project, idx) => (
          <article
            key={project.id}
            onMouseEnter={() => setAmbientHex(project.accent_hex)}
            className="surface-telemetry overflow-hidden rounded-[24px] p-4"
          >
            <Link href={`/work/${project.slug}`} className="block">
              <ProjectVisualSlab project={project} priority={idx === 0} />
            </Link>
            <div className="px-2 pt-5 pb-2">
              <p className="type-hud-label" style={{ color: project.accent_hex }}>
                0{idx + 1} · {project.category} · {project.year}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-[#A7B0BE]">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button variant="solid-white" size="sm" asChild>
                  <Link href={`/work/${project.slug}`}>
                    Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                {project.github_repo && (
                  <Button variant="glass" size="sm" asChild>
                    <a
                      href={`https://github.com/${project.github_repo}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Github className="h-3.5 w-3.5" /> Repo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { usePortfolioUI } from '@/components/layout/PortfolioProviders';
import { pad2 } from '@/lib/utils';
import {
  cameraAtProgress,
  cameraOnJumpArc,
  clampProgress,
  SCREEN_CAMERAS,
  SCREEN_PROGRESS,
  stageAtProgress,
  type CameraState,
} from '@/lib/showcase-camera';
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
      <div className="relative flex items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
          style={{ color: project.accent_hex }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent_hex }} />
          {project.category}
        </span>
        <span className="font-mono text-xs text-[#747F91]">{project.year}</span>
      </div>
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#747F91]">
          {project.subtitle || project.title}
        </p>
        <p className="mt-2 font-mono text-xs sm:text-sm text-white/90 break-words">
          {project.outcome_metric}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.tech_stack.slice(0, 4).map((tag) => (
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
              {pad2(index + 1)} / {pad2(total)}
            </span>
            <span className="h-[1px] w-8 bg-white/15" />
            <span className="type-hud-label text-[#747F91]">
              {project.category} · {project.year}
            </span>
          </div>

          <h3 className="mt-4 font-display text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-white break-words">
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

const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

/**
 * Sticky Viewport Multi-Screen Camera Showcase (400vh Tall Scroll Track)
 * Manual scroll maps progress to the 2x2 camera path. The number buttons bypass
 * that path and tween the camera directly to the chosen screen via one arc.
 */
export function FeaturedWorksList({ projects }: { projects: ProjectRecord[] }) {
  // Featured-first, filled from the published pool so the 2x2 camera always has 4 screens.
  const screens = useMemo(
    () => [...projects.filter((p) => p.is_featured), ...projects.filter((p) => !p.is_featured)].slice(0, 4),
    [projects],
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const { setAmbientHex, reducedMotion, scrollTo, cancelScrollTo } = usePortfolioUI();
  const [stageLabel, setStageLabel] = useState(screens[0]?.title ?? 'Selected Work');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeIndexRef = useRef<number>(0);
  const jumpingRef = useRef(false);
  const jumpAnimationRef = useRef<ReturnType<typeof animate> | null>(null);
  const jumpProgressRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const initialCamera = useMemo<CameraState>(
    () => SCREEN_CAMERAS[0] ?? { x: 0, y: 0, scale: 1 },
    [],
  );
  const cameraX = useMotionValue(initialCamera.x);
  const cameraY = useMotionValue(initialCamera.y);
  const cameraScale = useMotionValue(initialCamera.scale);

  const x = useTransform(cameraX, (value) => `${value}vw`);
  const y = useTransform(cameraY, (value) => `${value}vh`);
  const scale = cameraScale;

  const applyCamera = useCallback(
    (camera: CameraState) => {
      cameraX.set(camera.x);
      cameraY.set(camera.y);
      cameraScale.set(camera.scale);
    },
    [cameraX, cameraY, cameraScale],
  );

  const stopJumpAnimations = useCallback(() => {
    jumpAnimationRef.current?.stop();
    jumpAnimationRef.current = null;
  }, []);

  const syncStage = useCallback(
    (p: number) => {
      const nextIndex = stageAtProgress(p);
      if (nextIndex === activeIndexRef.current) return;
      activeIndexRef.current = nextIndex;

      setActiveIndex(nextIndex);
      if (nextIndex === -1) {
        setStageLabel(`Overview · ${screens.length} Systems`);
        setAmbientHex('#FFFFFF');
      } else {
        const screen = screens[nextIndex];
        setStageLabel(screen?.title ?? 'Selected Work');
        setAmbientHex(screen?.accent_hex ?? '#FFFFFF');
      }
    },
    [screens, setAmbientHex],
  );

  const jumpTopFor = useCallback((progress: number): number => {
    const el = trackRef.current;
    if (!el) return 0;
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const maxTrackScroll = Math.max(0, el.offsetHeight - window.innerHeight);
    const maxDocScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(maxDocScroll, Math.max(0, trackTop + maxTrackScroll * progress));
  }, []);

  const finishJump = useCallback(() => {
    if (!jumpingRef.current) return;
    stopJumpAnimations();
    jumpingRef.current = false;

    const targetProgress = jumpProgressRef.current ?? scrollYProgress.get();
    jumpProgressRef.current = null;
    scrollTo(jumpTopFor(targetProgress), { immediate: true });

    // Derive the final camera from where the scrollbar actually landed (no final snap).
    const el = trackRef.current;
    const maxTrackScroll = el ? Math.max(1, el.offsetHeight - window.innerHeight) : 1;
    const trackTop = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    const landed = clampProgress((window.scrollY - trackTop) / maxTrackScroll);
    applyCamera(cameraAtProgress(landed));
    syncStage(landed);
  }, [applyCamera, jumpTopFor, scrollTo, scrollYProgress, stopJumpAnimations, syncStage]);

  const cancelJump = useCallback(
    (resyncToScroll: boolean) => {
      if (!jumpingRef.current) return;
      stopJumpAnimations();
      cancelScrollTo();
      jumpingRef.current = false;
      jumpProgressRef.current = null;

      if (resyncToScroll) {
        const p = scrollYProgress.get();
        applyCamera(cameraAtProgress(p));
        syncStage(p);
      }
    },
    [applyCamera, cancelScrollTo, scrollYProgress, stopJumpAnimations, syncStage],
  );

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (jumpingRef.current) return;
    applyCamera(cameraAtProgress(p));
    syncStage(p);
  });

  useEffect(() => {
    if (reducedMotion) return;
    const p = scrollYProgress.get();
    applyCamera(cameraAtProgress(p));
    syncStage(p);
  }, [applyCamera, reducedMotion, scrollYProgress, syncStage]);

  // Real scroll input during a jump cancels it and returns control to scrolling.
  useEffect(() => {
    const interrupt = () => cancelJump(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(e.key)) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      interrupt();
    };
    window.addEventListener('wheel', interrupt, { passive: true });
    window.addEventListener('touchstart', interrupt, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', interrupt);
      window.removeEventListener('touchstart', interrupt);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cancelJump]);

  const jumpToScreen = useCallback(
    (idx: number) => {
      const el = trackRef.current;
      const screen = screens[idx];
      if (!el || !screen) return;
      if (idx === activeIndexRef.current) return;

      stopJumpAnimations();
      cancelScrollTo();
      jumpingRef.current = true;

      const targetProgress = SCREEN_PROGRESS[idx] ?? 0;
      const targetCamera = SCREEN_CAMERAS[idx] ?? initialCamera;
      jumpProgressRef.current = targetProgress;

      activeIndexRef.current = idx;
      setActiveIndex(idx);
      setStageLabel(screen.title);
      setAmbientHex(screen.accent_hex);

      const from: CameraState = { x: cameraX.get(), y: cameraY.get(), scale: cameraScale.get() };
      jumpAnimationRef.current = animate(0, 1, {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (t) => applyCamera(cameraOnJumpArc(from, targetCamera, t)),
        onComplete: finishJump,
      });

      scrollTo(jumpTopFor(targetProgress), { duration: 0.9 });
    },
    [
      applyCamera,
      cameraScale,
      cameraX,
      cameraY,
      cancelScrollTo,
      finishJump,
      initialCamera,
      jumpTopFor,
      screens,
      scrollTo,
      setAmbientHex,
      stopJumpAnimations,
    ],
  );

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
        <div className="flex items-center gap-5">
          {!reducedMotion && (
            <div className="hidden items-center gap-2.5 sm:flex">
              {screens.map((screen, i) => (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => jumpToScreen(i)}
                  aria-label={`Jump to ${screen.title}`}
                  className={`group flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                    activeIndex === i ? 'text-white' : 'text-[#747F91] hover:text-[#A7B0BE]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-sm border transition-all duration-300"
                    style={{
                      borderColor: screen.accent_hex,
                      backgroundColor: activeIndex === i ? screen.accent_hex : 'transparent',
                      boxShadow:
                        activeIndex === i ? `0 0 12px -2px ${screen.accent_hex}` : 'none',
                    }}
                  />
                  {pad2(i + 1)}
                </button>
              ))}
            </div>
          )}
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 type-hud-label text-[#A7B0BE] hover:text-white transition-colors"
          >
            View All ({projects.length}) <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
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
                  {activeIndex >= 0
                    ? `${pad2(activeIndex + 1)} / ${pad2(screens.length)}`
                    : 'GRID'} · {stageLabel}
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
                    {pad2(i + 1)}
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
                  style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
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
                {pad2(idx + 1)} · {project.category} · {project.year}
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-white break-words sm:text-2xl">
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

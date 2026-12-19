'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Download } from 'lucide-react';
import { RotatingStamp } from '@/components/ui/RotatingStamp';
import { Button } from '@/components/ui/Button';
import { LiquidGlassText } from './LiquidGlassText';
import type { SiteSettingsRecord } from '@/types/portfolio';

const HERO_LINES = ['ARPIT', 'DALAL'] as const;

export function DualPersonaHero({
  settings,
  latestSha,
}: {
  settings: SiteSettingsRecord;
  latestSha: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rawPct = useMotionValue(50);
  const seamPct = useSpring(rawPct, { stiffness: 180, damping: 26, mass: 0.9 });
  const [mode, setMode] = useState<'craft' | 'split' | 'systems'>('split');

  const clipPath = useMotionTemplate`inset(0 0 0 ${seamPct}%)`;
  const seamLeft = useMotionTemplate`${seamPct}%`;
  const leftOpacity = useTransform(seamPct, [15, 50, 85], [1, 0.92, 0.35]);
  const rightOpacity = useTransform(seamPct, [15, 50, 85], [0.35, 0.92, 1]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    rawPct.set(pct);
    setMode(pct < 38 ? 'systems' : pct > 62 ? 'craft' : 'split');
  };

  const handlePointerLeave = () => {
    rawPct.set(50);
    setMode('split');
  };

  const setPreset = (preset: 'craft' | 'split' | 'systems') => {
    setMode(preset);
    rawPct.set(preset === 'craft' ? 88 : preset === 'systems' ? 12 : 50);
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-x-clip px-5 pt-24 pb-20 sm:px-8 lg:px-12">
      {/* Subtle ghost outlined typography behind frosted layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 z-[1] hidden -translate-y-1/2 items-center justify-between px-4 md:flex opacity-80"
      >
        <span className="type-ghost-outline -translate-x-10">AI</span>
        <span className="type-ghost-outline translate-x-10">DEV</span>
      </div>

      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center"
      >
        {/* Semantic accessible heading */}
        <h1 className="sr-only">ARPIT DALAL</h1>

        {/* Top micro-meta row (sharp above frosted layer) */}
        <div className="relative z-20 mb-6 flex w-full max-w-[1160px] items-center justify-between gap-4">
          <motion.div style={{ opacity: leftOpacity }} className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5A26] shadow-[0_0_12px_#FF5A26]" />
            <span className="type-hud-label text-[#F4F5F7]">{settings.hero_left_label}</span>
          </motion.div>

          <span className="hidden sm:inline type-hud-label text-[#747F91]">
            {settings.location_label} · VIT PUNE ’27
          </span>

          <motion.div style={{ opacity: rightOpacity }} className="flex items-center gap-2.5">
            <span className="type-hud-label text-[#F4F5F7]">{settings.hero_right_label}</span>
            <span className="h-2 w-2 rounded-full bg-[#1E90FF] shadow-[0_0_12px_#1E90FF]" />
          </motion.div>
        </div>

        {/* Interactive Split-Stage Frame */}
        <div className="relative flex w-full max-w-[1220px] items-center justify-center">
          {/* Left Floating Glass Chips (Desktop — sharp above frosted layer) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{ opacity: leftOpacity }}
            className="absolute left-0 top-[22%] z-20 hidden flex-col gap-3 lg:flex"
          >
            <div className="surface-glass-chip rounded-xl px-4 py-2.5">
              <p className="type-hud-label text-[#FF5A26]">01 · AGENTS</p>
              <p className="mt-1 text-xs text-[#F4F5F7]">9-Role DAG Orchestration</p>
            </div>
            <div className="surface-glass-chip translate-x-6 rounded-xl px-4 py-2.5">
              <p className="type-hud-label text-[#FF5A26]">02 · RESEARCH</p>
              <p className="mt-1 text-xs text-[#F4F5F7]">AIP &amp; IEEE Accepted</p>
            </div>
          </motion.div>

          {/* Right Floating Glass Chips (Desktop — sharp above frosted layer) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ opacity: rightOpacity }}
            className="absolute right-0 top-[20%] z-20 hidden flex-col items-end gap-3 lg:flex"
          >
            <div className="surface-glass-chip rounded-xl px-4 py-2.5 text-right">
              <p className="type-hud-label text-[#1E90FF]">03 · STACK</p>
              <p className="mt-1 text-xs text-[#F4F5F7]">Next.js · Supabase · Kotlin</p>
            </div>
            <div className="surface-glass-chip -translate-x-6 rounded-xl px-4 py-2.5 text-right">
              <p className="type-hud-label text-[#1E90FF]">04 · COMMIT</p>
              <p className="mt-1 font-mono text-xs text-[#F4F5F7]">main @ {latestSha.slice(0, 7)}</p>
            </div>
          </motion.div>

          {/* Tilted Dual-Lit Obsidian Bust Frame — 100% original crisp, sharp, dark contrast */}
          <motion.div
            data-cursor="SCRUB"
            initial={{ scale: 1.03, rotate: -3.2 }}
            animate={{ scale: 1, rotate: -1.8 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 aspect-[3/4] w-[min(82vw,390px)] sm:w-[410px] overflow-hidden rounded-[26px] border border-white/15 bg-[#0B0D10] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <Image
              src="/hero/craft-hero.jpg"
              alt="Minimalist obsidian sculpture rim-lit in warm vermilion representing AI and systems craft"
              fill
              priority
              sizes="(max-width: 640px) 82vw, 410px"
              className="object-cover select-none pointer-events-none"
            />

            <motion.div
              style={{ clipPath }}
              className="absolute inset-0 select-none pointer-events-none"
            >
              <Image
                src="/hero/systems-hero.jpg"
                alt="Identical obsidian sculpture rim-lit in electric cobalt representing full-stack engineering"
                fill
                priority
                sizes="(max-width: 640px) 82vw, 410px"
                className="object-cover"
              />
            </motion.div>

            {/* Razor-thin glowing seam handle */}
            <motion.div
              aria-hidden="true"
              style={{ left: seamLeft }}
              className="pointer-events-none absolute inset-y-0 z-10 w-[1px] bg-gradient-to-b from-transparent via-white/75 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.65)]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/10"
            />
          </motion.div>

          {/* Glossy transparent molded liquid-glass typography directly over the sharp bust */}
          <div className="pointer-events-none absolute inset-x-0 top-[56%] z-20 -translate-y-1/2 flex justify-center">
            <LiquidGlassText lines={HERO_LINES} />
          </div>
        </div>

        {/* Mode Scrubber Pills (sharp above frosted layer) */}
        <div className="relative z-20 mt-7 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#151920]/85 p-1 backdrop-blur-md">
          {(
            [
              { id: 'craft', label: 'Systems & AI', dot: '#FF5A26' },
              { id: 'split', label: 'Split', dot: '#F4F5F7' },
              { id: 'systems', label: 'Full-Stack', dot: '#1E90FF' },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreset(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  active ? 'bg-white text-[#0B0D10] font-semibold' : 'text-[#A7B0BE] hover:text-white'
                }`}
              >
                {!active && <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.dot }} />}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tagline + Primary Actions + Rotating Stamp (sharp above frosted layer) */}
        <div className="relative z-20 mt-8 flex w-full max-w-[1160px] flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-[44ch] text-center md:text-left">
            <p className="text-sm sm:text-base leading-relaxed text-[#A7B0BE]">
              CS undergraduate at <span className="text-[#F4F5F7]">VIT Pune</span> who pairs
              end-to-end software engineering with autonomous AI agents, offline-first BLE mesh
              systems, and peer-reviewed research.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Button variant="solid-white" size="md" asChild>
                <Link href="/work">View Selected Work</Link>
              </Button>
              <Button variant="glass" size="md" asChild>
                <a href={settings.resume_url} download>
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>

          <RotatingStamp href="#selected-work" label="SCROLL TO EXPLORE · SELECTED WORK · " />
        </div>
      </div>
    </section>
  );
}

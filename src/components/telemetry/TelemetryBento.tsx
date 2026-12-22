'use client';

import React, { useEffect, useState } from 'react';
import { Award, BookOpen, Download, GitBranch, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { pad2 } from '@/lib/utils';
import type { GitHubStatsRecord, SiteSettingsRecord, SkillPillarRecord } from '@/types/portfolio';

export function TelemetryBento({
  skills,
  github,
  settings,
  publicationsCount,
  certificationsCount,
}: {
  skills: SkillPillarRecord[];
  github: GitHubStatsRecord;
  settings: SiteSettingsRecord;
  publicationsCount: number;
  certificationsCount: number;
}) {
  const [activeIdxRaw, setActiveIdx] = useState(0);
  const activeIdx = Math.min(activeIdxRaw, Math.max(0, skills.length - 1));
  const [localTime, setLocalTime] = useState('--:-- IST');

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: settings.timezone,
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date()) + ' IST',
        );
      } catch {
        setLocalTime('--:--');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [settings.timezone]);

  const active = skills[activeIdx];
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const arcSpan = circumference * 0.78;
  const levelScore = Math.min(100, Math.max(0, active?.level_score ?? 0));
  const strokeDashoffset = arcSpan * (1 - levelScore / 100);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!skills.length) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % skills.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + skills.length) % skills.length);
    }
  };

  const maxWeek = Math.max(1, ...(github.contribution_weeks ?? []));

  return (
    <section className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mb-10">
        <p className="type-hud-label text-[#1E90FF]">PROOF TELEMETRY</p>
        <h2 className="type-section-heading mt-3 text-[#F4F5F7]">
          Measured craft, live signal.
        </h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Card A: Rotary Skill Spectrum Dial (Image 3 Cybertruck dial inspired!) */}
        <div
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-label="Interactive skill dial. Use left and right arrow keys or buttons to switch skill pillars."
          className="surface-telemetry relative overflow-hidden rounded-[24px] p-6 sm:p-8 lg:col-span-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E90FF]/60"
        >
          {!active ? (
            <p className="py-12 text-center font-mono text-xs uppercase tracking-wider text-[#747F91]">
              No skill pillars configured.
            </p>
          ) : (
          <>
          <div className="flex flex-col items-center gap-8 sm:flex-row">
            {/* Glowing SVG Rotary Gauge */}
            <div className="relative flex h-[220px] w-[220px] shrink-0 items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full opacity-25 blur-2xl transition-colors duration-500"
                style={{ backgroundColor: active.accent_hex }}
              />
              <svg viewBox="0 0 210 210" className="h-full w-full -rotate-[230deg]" aria-hidden="true">
                <circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={`${arcSpan} ${circumference}`}
                />
                <motion.circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  stroke={active.accent_hex}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={`${arcSpan} ${circumference}`}
                  animate={{ strokeDashoffset }}
                  transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                  style={{ filter: `drop-shadow(0 0 10px ${active.accent_hex})` }}
                />
              </svg>

              <div className="surface-telemetry-inset absolute flex h-[132px] w-[132px] flex-col items-center justify-center rounded-full">
                <span className="type-telemetry-num text-white">{levelScore}</span>
                <span
                  className={`mt-1 max-w-[114px] px-1 text-center font-mono uppercase text-[#747F91] ${
                    active.label.length > 14
                      ? 'break-words text-[8px] leading-[1.3] tracking-[0.05em]'
                      : 'text-[10px] tracking-[0.14em]'
                  }`}
                >
                  {active.label}
                </span>
              </div>
            </div>

            {/* Pillar Details + Selector Buttons */}
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="type-hud-label" style={{ color: active.accent_hex }}>
                PILLAR {pad2(activeIdx + 1)} · {active.project_count} PROJECTS
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{active.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B0BE]">{active.description}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {active.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#F4F5F7]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tactile Bottom Mode Switchers (Image 3 inspired) */}
          <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {skills.map((skill, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-xl px-3 py-2.5 text-center font-mono text-[11px] leading-tight break-words transition-[background-color,color,transform,box-shadow] duration-150 active:scale-[0.97] cursor-pointer ${
                    selected
                      ? 'bg-[#1E90FF] text-white font-semibold shadow-[0_0_24px_-4px_rgba(30,144,255,0.65)]'
                      : 'surface-telemetry-inset text-[#A7B0BE] hover:text-white'
                  }`}
                >
                  {skill.label}
                </button>
              );
            })}
          </div>
          </>
          )}
        </div>

        {/* Card B: GitHub Pulse */}
        <div className="surface-telemetry flex flex-col justify-between rounded-[24px] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="type-hud-label text-[#A7B0BE]">GITHUB PULSE</span>
              <a
                href="https://github.com/ArpitDalal05"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[10px] uppercase tracking-wider text-[#A7B0BE] hover:text-white"
              >
                @ARPITDALAL05
              </a>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="type-telemetry-num text-white">{github.total_commits_year}</span>
              <span className="text-xs text-[#747F91]">commit/yr</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="surface-telemetry-inset rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#747F91]">
                  <GitBranch className="h-3.5 w-3.5" /> Public Repos
                </div>
                <p className="mt-1 font-heading text-xl font-semibold text-white tabular-nums">
                  {github.public_repos}
                </p>
              </div>
              <div className="surface-telemetry-inset rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-[#747F91]">
                  <Star className="h-3.5 w-3.5" /> Stars
                </div>
                <p className="mt-1 font-heading text-xl font-semibold text-white tabular-nums">
                  {github.total_stars}
                </p>
              </div>
            </div>
          </div>

          {/* 24-week contribution sparkline bars */}
          <div className="mt-7">
            <div className="flex h-16 items-end gap-1" aria-label="24-week contribution sparkline">
              {(github.contribution_weeks ?? []).map((count, i) => (
                <div
                  key={i}
                  title={`Week ${i + 1}: ${count} contributions`}
                  className="flex-1 rounded-t-sm transition-colors hover:bg-[#34D399]"
                  style={{
                    height: `${Math.max(12, Math.round((count / maxWeek) * 100))}%`,
                    backgroundColor:
                      count / maxWeek > 0.65 ? '#1E90FF' : 'rgba(255,255,255,0.16)',
                  }}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[#747F91]">
              @ArpitDalal05 · 24-week cadence
            </p>
          </div>
        </div>

        {/* Card C: Research & Credentials */}
        <div className="surface-telemetry flex flex-col justify-between gap-6 rounded-[24px] p-6 sm:flex-row sm:items-center lg:col-span-7">
          <div className="grid flex-1 grid-cols-3 gap-4">
            <div>
              <p className="flex items-center gap-1.5 type-hud-label text-[#747F91]">
                <BookOpen className="h-3.5 w-3.5 text-[#FF5A26]" /> Papers
              </p>
              <p className="mt-2 font-heading text-3xl font-light text-white tabular-nums">
                {pad2(publicationsCount)}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 type-hud-label text-[#747F91]">
                <Award className="h-3.5 w-3.5 text-[#1E90FF]" /> Certs
              </p>
              <p className="mt-2 font-heading text-3xl font-light text-white tabular-nums">
                {pad2(certificationsCount)}
              </p>
            </div>
            <div>
              <p className="type-hud-label text-[#747F91]">CGPA</p>
              <p className="mt-2 font-heading text-3xl font-light text-white tabular-nums">
                8.35
              </p>
            </div>
          </div>

          <Button variant="glass" size="md" asChild className="shrink-0">
            <a href={settings.resume_url} download>
              <Download className="h-3.5 w-3.5" /> Resume PDF
            </a>
          </Button>
        </div>

        {/* Card D: Live Local Status */}
        <div className="surface-telemetry flex items-center justify-between gap-4 rounded-[24px] p-6 lg:col-span-5">
          <div>
            <p className="type-hud-label text-[#747F91]">BASE / LOCAL TIME</p>
            <p className="mt-1.5 font-heading text-2xl font-light text-white tabular-nums">
              {localTime}
            </p>
            <p className="mt-1 text-xs text-[#A7B0BE]">{settings.location_label}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#34D399]/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#34D399]">
            <span className="live-dot h-2 w-2 rounded-full bg-[#34D399]" />
            Open
          </div>
        </div>
      </div>
    </section>
  );
}

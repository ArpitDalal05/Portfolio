import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DualPersonaHero } from '@/components/hero/DualPersonaHero';
import { FeaturedWorksList } from '@/components/showcase/FeaturedWorksList';
import { TelemetryBento } from '@/components/telemetry/TelemetryBento';
import { ClosingContactCTA } from '@/components/showcase/ClosingContactCTA';
import {
  getCertifications,
  getFeaturedProjects,
  getGithubStats,
  getPublications,
  getSiteSettings,
  getSkillPillars,
} from '@/lib/queries/portfolio';

export const revalidate = 3600;

export default async function HomePage() {
  const [settings, featuredProjects, skills, github] = await Promise.all([
    getSiteSettings(),
    getFeaturedProjects(),
    getSkillPillars(),
    getGithubStats(),
  ]);
  const publications = getPublications();
  const certifications = getCertifications();

  return (
    <>
      <DualPersonaHero settings={settings} latestSha={github.latest_sha} />

      <FeaturedWorksList projects={featuredProjects} />

      <TelemetryBento
        skills={skills}
        github={github}
        settings={settings}
        publicationsCount={publications.length}
        certificationsCount={certifications.length}
      />

      {/* Dual Manifesto About Split (Adham Dannaway structural clarity) */}
      <section className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div className="border-t border-[#FF5A26]/70 pt-6">
            <p className="type-hud-label text-[#FF5A26]">PART AI &amp; RESEARCH</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
              Systems that reason, verify &amp; hold up.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A7B0BE]">
              I design deterministic multi-agent workflows, behavioral anomaly detectors, and
              offline-first BLE mesh protocols — backed by 4 peer-reviewed / conference research
              papers across AIP and IEEE venues.
            </p>
          </div>
          <div className="border-t border-[#1E90FF]/70 pt-6">
            <p className="type-hud-label text-[#1E90FF]">PART FULL-STACK ENGINEER</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-white sm:text-3xl">
              Fast, shippable products people actually enjoy.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A7B0BE]">
              From AES-256 encrypted retail POS flows on Supabase + Next.js to containerized solar
              sizing tools cutting turnaround by 94%, I care deeply about clean code, tactile UI
              polish, and measurable outcomes.
            </p>
          </div>
        </div>

        {/* Publications Trust Strip */}
        <div className="mt-14 surface-telemetry rounded-[24px] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
            <span className="type-hud-label text-[#A7B0BE]">PUBLISHED &amp; ACCEPTED RESEARCH</span>
            <Link href="/about" className="inline-flex items-center gap-1 type-hud-label text-white hover:text-[#FF5A26] transition-colors">
              Full Bio &amp; Certs <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {publications.slice(0, 4).map((pub) => (
              <div key={pub.id} className="group flex flex-col justify-between gap-2 border-l border-white/10 pl-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      pub.status === 'Published'
                        ? 'bg-[#34D399]/15 text-[#34D399]'
                        : pub.status === 'Accepted'
                          ? 'bg-[#1E90FF]/15 text-[#1E90FF]'
                          : 'bg-[#FF5A26]/15 text-[#FF5A26]'
                    }`}
                  >
                    {pub.status}
                  </span>
                  <span className="font-mono text-[10px] text-[#747F91]">{pub.date_label}</span>
                </div>
                <p className="text-sm font-medium text-[#F4F5F7] leading-snug">{pub.title}</p>
                <p className="text-xs text-[#747F91]">{pub.venue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingContactCTA settings={settings} />
    </>
  );
}

import type { Metadata } from 'next';
import React from 'react';
import { ArrowUpRight, Download, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { pad2 } from '@/lib/utils';
import {
  getCertifications,
  getExperience,
  getPublications,
  getSiteSettings,
} from '@/lib/queries/portfolio';

export const metadata: Metadata = {
  title: 'About & Research',
  description: 'Background, leadership, certifications, and peer-reviewed publications of Arpit Dalal.',
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const experience = getExperience();
  const certifications = getCertifications();
  const publications = getPublications();

  return (
    <section className="mx-auto max-w-[1120px] px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <p className="type-hud-label text-[#FF5A26]">ABOUT / PROFILE</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
        Arpit Dalal
      </h1>
      <p className="mt-5 max-w-[64ch] text-base leading-relaxed text-[#A7B0BE]">
        Computer Science undergraduate at <span className="text-white">Vishwakarma Institute of Technology, Pune</span>{' '}
        (2027, CGPA 8.35/10) pairing full-stack software engineering with autonomous AI automation, offline-first
        networking, and data systems. Comfortable with fast execution and end-to-end ownership.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button variant="solid-white" size="md" asChild>
          <a href={settings.resume_url} download>
            <Download className="h-4 w-4" /> Download Resume PDF
          </a>
        </Button>
        <Button variant="glass" size="md" asChild>
          <a href={settings.social_links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>

      {/* Education */}
      <div className="surface-telemetry mt-14 flex flex-col gap-3 rounded-[24px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <div className="surface-telemetry-inset flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#1E90FF]">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-semibold text-white">
              B.Tech — Computer Science &amp; Engineering
            </h2>
            <p className="mt-1 text-sm text-[#A7B0BE]">
              Vishwakarma Institute of Technology, Pune · DBMS, Software Engineering, Data Science, Statistics
            </p>
          </div>
        </div>
        <div className="font-mono text-xs text-[#34D399] sm:text-right">
          <p>Class of 2027</p>
          <p className="mt-1 text-white">CGPA: 8.35 / 10</p>
        </div>
      </div>

      {/* Experience & Leadership */}
      <div className="mt-14">
        <h2 className="type-hud-label text-[#1E90FF]">EXPERIENCE &amp; LEADERSHIP</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {experience.map((exp) => (
            <div key={exp.id} className="surface-telemetry rounded-[22px] p-6">
              <h3 className="font-heading text-lg font-semibold text-white">{exp.role}</h3>
              <p className="mt-1 text-xs text-[#A7B0BE]">
                {exp.org} · {exp.location}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A7B0BE]">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A26]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Publications */}
      <div className="mt-14">
        <h2 className="type-hud-label text-[#FF5A26]">PUBLICATIONS ({pad2(publications.length)})</h2>
        <div className="mt-5 divide-y divide-white/[0.08] rounded-[24px] border border-white/[0.08] bg-[#151920]/70 px-6">
          {publications.map((pub) => (
            <div key={pub.id} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[68ch]">
                <p className="font-heading text-base font-medium text-white">{pub.title}</p>
                <p className="mt-1 text-xs text-[#747F91]">{pub.venue}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F5F7]">
                  {pub.status}
                </span>
                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#1E90FF] hover:text-white"
                  >
                    Link <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-14">
        <h2 className="type-hud-label text-[#34D399]">CERTIFICATIONS ({pad2(certifications.length)})</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <div key={c.id} className="surface-telemetry rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#747F91]">{c.date_label}</p>
              <p className="mt-2 font-heading text-sm font-semibold text-white">{c.title}</p>
              <p className="mt-1 text-xs text-[#A7B0BE]">{c.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

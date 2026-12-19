import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { SiteSettingsRecord } from '@/types/portfolio';

export function Footer({
  settings,
  latestSha,
}: {
  settings: SiteSettingsRecord;
  latestSha: string;
}) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#0B0D10]/80 py-14">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-3 lg:px-12">
        <div>
          <p className="font-display text-xl font-bold uppercase tracking-tight text-[#F4F5F7]">
            {settings.owner_name}
          </p>
          <p className="mt-2 max-w-[30ch] text-sm text-[#A7B0BE]">
            Software Engineering &amp; AI · B.Tech CSE, VIT Pune (2027).
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#A7B0BE]">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/work" className="hover:text-white transition-colors">Work</Link>
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/lab" className="hover:text-white transition-colors">Lab</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          <a href={settings.resume_url} download className="hover:text-white transition-colors">
            Resume PDF
          </a>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <div className="flex items-center gap-5 type-hud-label text-[#A7B0BE]">
            <a
              href={settings.social_links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={settings.social_links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="mt-2 font-mono text-[11px] text-[#747F91]">
            © {new Date().getFullYear()} {settings.owner_name} · sha:{latestSha.slice(0, 7)}
          </p>
        </div>
      </div>
    </footer>
  );
}

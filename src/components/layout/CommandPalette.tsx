'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { ArrowUpRight, Copy, Download, FileCode2, Home, Mail, User } from 'lucide-react';
import { copyToClipboard } from '@/lib/clipboard';
import { useDialogA11y } from '@/lib/use-dialog-a11y';
import { usePortfolioUI } from './PortfolioProviders';
import type { ProjectRecord, SiteSettingsRecord } from '@/types/portfolio';

export function CommandPalette({
  projects,
  settings,
}: {
  projects: ProjectRecord[];
  settings: SiteSettingsRecord;
}) {
  const router = useRouter();
  const { cmdOpen, setCmdOpen } = usePortfolioUI();
  const dialogRef = useDialogA11y(cmdOpen, () => setCmdOpen(false));

  const go = (href: string) => {
    setCmdOpen(false);
    router.push(href);
  };

  if (!cmdOpen) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 pt-[12vh] px-4 backdrop-blur-sm"
      onClick={() => setCmdOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="surface-glass-strong w-full max-w-[560px] overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command className="flex flex-col text-[#F4F5F7]">
          <div className="flex items-center border-b border-white/10 px-4">
            <Command.Input
              autoFocus
              placeholder="Jump to project, page, or action…"
              className="h-13 w-full bg-transparent text-sm text-white placeholder:text-[#747F91] focus:outline-none"
            />
            <kbd className="rounded-md border border-white/15 px-2 py-0.5 font-mono text-[10px] text-[#747F91]">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-[340px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[#747F91]">
              No matches found.
            </Command.Empty>

            <Command.Group heading="Pages" className="px-2 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#747F91]">
              {[
                { label: 'Home', href: '/', icon: Home },
                { label: 'Work Archive', href: '/work', icon: FileCode2 },
                { label: 'About & Research', href: '/about', icon: User },
                { label: 'Contact', href: '/contact', icon: Mail },
              ].map((item) => (
                <Command.Item
                  key={item.href}
                  onSelect={() => go(item.href)}
                  className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#E2E6EC] aria-selected:bg-white/10 aria-selected:text-white"
                >
                  <item.icon className="h-4 w-4 text-[#A7B0BE]" />
                  {item.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Case Studies" className="mt-2 px-2 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#747F91]">
              {projects.map((p) => (
                <Command.Item
                  key={p.id}
                  onSelect={() => go(`/work/${p.slug}`)}
                  className="mt-0.5 flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#E2E6EC] aria-selected:bg-white/10 aria-selected:text-white"
                >
                  <span className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.accent_hex }} />
                    {p.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#747F91]">{p.year}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Actions" className="mt-2 px-2 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#747F91]">
              <Command.Item
                onSelect={async () => {
                  await copyToClipboard(settings.email, 'Email copied');
                  setCmdOpen(false);
                }}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#E2E6EC] aria-selected:bg-white/10"
              >
                <Copy className="h-4 w-4 text-[#A7B0BE]" /> Copy Email ({settings.email})
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.open(settings.resume_url, '_blank');
                  setCmdOpen(false);
                }}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#E2E6EC] aria-selected:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#A7B0BE]" /> Download Resume PDF
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  window.open(settings.social_links.github, '_blank');
                  setCmdOpen(false);
                }}
                className="mt-0.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#E2E6EC] aria-selected:bg-white/10"
              >
                <ArrowUpRight className="h-4 w-4 text-[#A7B0BE]" /> Open GitHub Profile
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

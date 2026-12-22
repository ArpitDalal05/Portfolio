'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Copy, Download, X } from 'lucide-react';
import { copyToClipboard } from '@/lib/clipboard';
import { useDialogA11y } from '@/lib/use-dialog-a11y';
import { usePortfolioUI } from './PortfolioProviders';
import type { SiteSettingsRecord } from '@/types/portfolio';

const ITEMS = [
  { num: '01', label: 'Home', href: '/', note: 'Dual-stage showcase' },
  { num: '02', label: 'Work', href: '/work', note: 'Case studies & archive' },
  { num: '03', label: 'About', href: '/about', note: 'Story, research & certs' },
  { num: '04', label: 'Lab', href: '/lab', note: 'Experiments & repos' },
  { num: '05', label: 'Contact', href: '/contact', note: 'Start a conversation' },
];

export function MenuOverlay({ settings }: { settings: SiteSettingsRecord }) {
  const { menuOpen, setMenuOpen } = usePortfolioUI();
  const dialogRef = useDialogA11y(menuOpen, () => setMenuOpen(false));

  const copyEmail = () => copyToClipboard(settings.email);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site index navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between surface-glass-strong px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
            <span className="type-hud-label text-[#A7B0BE]">INDEX / {settings.monogram}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="surface-glass-chip inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/15 active:scale-[0.95] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <motion.nav
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto grid w-full max-w-[1280px] gap-2 sm:gap-3"
          >
            {ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-white/[0.07] py-4 sm:py-5 transition-colors hover:border-[#FF5A26]/60"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="font-mono text-xs text-[#747F91] group-hover:text-[#FF5A26] transition-colors">
                    {item.num}
                  </span>
                  <span className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F4F5F7] group-hover:translate-x-2 transition-transform duration-200">
                    {item.label}
                  </span>
                </div>
                <span className="hidden sm:inline type-hud-label text-[#747F91] group-hover:text-[#F4F5F7] transition-colors">
                  {item.note}
                </span>
              </Link>
            ))}
          </motion.nav>

          <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="surface-glass-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-[#F4F5F7] hover:bg-white/15 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                {settings.email}
              </button>
              <a
                href={settings.resume_url}
                download
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B0D10] hover:bg-[#EAECEF]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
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
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

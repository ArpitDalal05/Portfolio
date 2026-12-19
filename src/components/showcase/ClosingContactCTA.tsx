'use client';

import React from 'react';
import Link from 'next/link';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import type { SiteSettingsRecord } from '@/types/portfolio';

export function ClosingContactCTA({ settings }: { settings: SiteSettingsRecord }) {
  const copy = async () => {
    await navigator.clipboard.writeText(settings.email);
    toast.success('Email copied to clipboard', { description: settings.email });
  };

  return (
    <section className="relative z-10 mx-auto max-w-[1120px] px-5 py-24 text-center sm:px-8 lg:py-32">
      <p className="type-hud-label text-[#FF5A26]">LET’S BUILD SOMETHING SHARP</p>
      <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
        Have something worth shipping?
      </h2>
      <p className="mx-auto mt-5 max-w-[46ch] text-sm sm:text-base text-[#A7B0BE]">
        Open to software engineering internships, AI agent builds, full-stack collaborations, and research partnerships.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button variant="solid-white" size="lg" asChild>
          <Link href="/contact">Start a Conversation</Link>
        </Button>
        <Button variant="glass" size="lg" onClick={copy}>
          <Copy className="h-4 w-4" />
          {settings.email}
        </Button>
      </div>
    </section>
  );
}

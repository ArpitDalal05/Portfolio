'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[70dvh] max-w-[720px] flex-col items-center justify-center px-5 text-center">
      <p className="type-hud-label text-[#F87171]">RUNTIME / ERROR</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold uppercase text-white sm:text-5xl">
        Something hiccuped
      </h1>
      <p className="mt-3 text-sm text-[#A7B0BE]">Please try reloading this section.</p>
      <Button variant="solid-white" size="md" onClick={reset} className="mt-7">
        Try Again
      </Button>
    </section>
  );
}

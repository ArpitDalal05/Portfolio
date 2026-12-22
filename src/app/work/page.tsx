import type { Metadata } from 'next';
import React from 'react';
import { getAllProjects } from '@/lib/queries/portfolio';
import { WorkArchiveClient } from '@/components/showcase/WorkArchiveClient';
import { pad2 } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Work Archive',
  description: 'Selected software engineering, multi-agent AI, Bluetooth mesh, and full-stack case studies by Arpit Dalal.',
};

export const revalidate = 3600;

export default async function WorkPage() {
  const projects = await getAllProjects();

  return (
    <section className="mx-auto max-w-[1280px] px-5 pt-32 pb-24 sm:px-8 lg:px-12">
      <p className="type-hud-label text-[#FF5A26]">ARCHIVE / {pad2(projects.length)}</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
        Selected Work
      </h1>
      <p className="mt-4 max-w-[54ch] text-sm sm:text-base text-[#A7B0BE]">
        End-to-end builds spanning offline-first Android BLE networking, autonomous multi-agent orchestration,
        containerized engineering tools, and encrypted full-stack web products.
      </p>

      <WorkArchiveClient projects={projects} />
    </section>
  );
}

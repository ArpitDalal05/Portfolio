import type { Metadata } from 'next';
import React from 'react';
import { getSiteSettings } from '@/lib/queries/portfolio';
import { ContactForm } from '@/components/showcase/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Arpit Dalal for engineering internships, AI builds, full-stack work, or research collaborations.',
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <section className="mx-auto max-w-[920px] px-5 pt-32 pb-24 sm:px-8">
      <p className="type-hud-label text-[#34D399]">CONTACT / DIRECT</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-6xl">
        Let’s Talk
      </h1>
      <p className="mt-4 max-w-[54ch] text-sm sm:text-base text-[#A7B0BE]">
        Have a role, project, or research idea in mind? Drop a note below — stored securely only to reply to your inquiry.
      </p>

      <div className="mt-10">
        <ContactForm email={settings.email} />
      </div>
    </section>
  );
}

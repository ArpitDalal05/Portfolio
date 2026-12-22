'use client';

import React, { useActionState, useState } from 'react';
import Script from 'next/script';
import { CheckCircle2, Copy, Loader2, Send } from 'lucide-react';
import { copyToClipboard } from '@/lib/clipboard';
import { submitInquiry, type ContactActionState } from '@/lib/actions/contact';
import { Button } from '@/components/ui/Button';

const TYPES = ['Full-Stack Build', 'AI / Agents', 'Research / Collab', 'Internship / Role', 'Other'] as const;

const initialState: ContactActionState = { ok: false };
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(submitInquiry, initialState);
  const [projectType, setProjectType] = useState<string>('Full-Stack Build');

  const copyEmail = () => copyToClipboard(email, 'Email copied');

  if (state.ok) {
    return (
      <div className="surface-telemetry rounded-[24px] p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#34D399]/15 text-[#34D399]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 font-heading text-2xl font-semibold text-white">Message received</h2>
        <p className="mt-2 text-sm text-[#A7B0BE]">{state.message}</p>
        {state.ticketId && (
          <p className="mt-4 inline-block rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#34D399]">
            REF: {state.ticketId}
          </p>
        )}
      </div>
    );
  }

  return (
    <form action={action} className="surface-telemetry space-y-6 rounded-[24px] p-6 sm:p-8">
      {/* Honeypot */}
      <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="projectType" value={projectType} />

      <div>
        <span className="type-hud-label text-[#A7B0BE]">WHAT ARE WE BUILDING?</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const active = projectType === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setProjectType(t)}
                className={`rounded-full px-3.5 py-2 font-mono text-[11px] transition-colors cursor-pointer ${
                  active ? 'bg-white text-[#0B0D10] font-semibold' : 'surface-telemetry-inset text-[#A7B0BE] hover:text-white'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="type-hud-label text-[#A7B0BE]">Name</label>
          <input
            id="name"
            name="name"
            required
            placeholder="Your name"
            className="surface-telemetry-inset mt-2 h-12 w-full rounded-xl px-4 text-sm text-white placeholder:text-[#747F91] focus:border-white/30 focus:outline-none"
          />
          {state.fieldErrors?.name && (
            <p className="mt-1.5 text-xs text-[#F87171]">{state.fieldErrors.name[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="type-hud-label text-[#A7B0BE]">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="surface-telemetry-inset mt-2 h-12 w-full rounded-xl px-4 text-sm text-white placeholder:text-[#747F91] focus:border-white/30 focus:outline-none"
          />
          {state.fieldErrors?.email && (
            <p className="mt-1.5 text-xs text-[#F87171]">{state.fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="type-hud-label text-[#A7B0BE]">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about the project, role, or timeline…"
          className="surface-telemetry-inset mt-2 w-full rounded-xl p-4 text-sm text-white placeholder:text-[#747F91] focus:border-white/30 focus:outline-none"
        />
        {state.fieldErrors?.message && (
          <p className="mt-1.5 text-xs text-[#F87171]">{state.fieldErrors.message[0]}</p>
        )}
      </div>

      {!state.ok && state.message && (
        <p className="rounded-xl border border-[#F87171]/30 bg-[#F87171]/10 px-4 py-2.5 text-xs text-[#F87171]">
          {state.message}
        </p>
      )}

      {turnstileSiteKey && (
        <div className="flex justify-center">
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <Button variant="solid-white" size="lg" type="submit" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          {pending ? 'Sending…' : 'Send Message'}
        </Button>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 font-mono text-xs text-[#A7B0BE] hover:text-white cursor-pointer"
        >
          <Copy className="h-3.5 w-3.5" /> {email}
        </button>
      </div>
    </form>
  );
}

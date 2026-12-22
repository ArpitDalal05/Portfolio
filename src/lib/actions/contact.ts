'use server';

import crypto from 'node:crypto';
import { headers } from 'next/headers';
import { Resend } from 'resend';
import { createAdminSupabase } from '@/lib/supabase/admin';
import { contactSchema } from '@/lib/validators';

export interface ContactActionState {
  ok: boolean;
  message?: string;
  ticketId?: string;
  fieldErrors?: Record<string, string[]>;
}

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'arpit.dalal23@vit.edu';
const recentSubmissions = new Map<string, number[]>();

function throttled(ipHash: string): boolean {
  const now = Date.now();
  const cutoff = now - 60 * 60 * 1000;
  const recent = (recentSubmissions.get(ipHash) ?? []).filter((t) => t > cutoff);
  recentSubmissions.set(ipHash, recent);
  if (recent.length >= 3) return true;
  recent.push(now);
  return false;
}

async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function submitInquiry(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    projectType: String(formData.get('projectType') ?? 'Full-Stack Build'),
    budget: String(formData.get('budget') ?? ''),
    message: String(formData.get('message') ?? ''),
    companyWebsite: String(formData.get('companyWebsite') ?? ''),
    turnstileToken: String(formData.get('cf-turnstile-response') ?? ''),
  };

  // Honeypot silent success for bots
  if (raw.companyWebsite.trim().length > 0) {
    return { ok: true, ticketId: 'AD-OK', message: 'Thanks — your message has been received.' };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: 'Please fix the highlighted fields.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!(await verifyTurnstile(raw.turnstileToken))) {
    return { ok: false, message: 'Verification failed. Please refresh the form and try again.' };
  }

  const h = await headers();
  const ip =
    h.get('x-real-ip')?.trim() ||
    h.get('x-forwarded-for')?.split(',').map((part) => part.trim()).filter(Boolean).pop() ||
    'unknown';
  const salt = process.env.IP_HASH_SALT ?? 'arpit-portfolio-salt';
  const ipHash = crypto.createHash('sha256').update(`${ip}:${salt}`).digest('hex');

  const ticketId = `AD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  // Optional Supabase insert + rate limit when configured
  const admin = createAdminSupabase();
  if (!admin && throttled(ipHash)) {
    return {
      ok: false,
      message: `Too many submissions in the last hour. Please email ${ADMIN_EMAIL} directly.`,
    };
  }
  if (admin) {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await admin
      .from('contact_messages')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', oneHourAgo);

    if ((count ?? 0) >= 3) {
      return {
        ok: false,
        message: `Too many submissions in the last hour. Please email ${ADMIN_EMAIL} directly.`,
      };
    }

    const { error } = await admin.from('contact_messages').insert({
      sender_name: parsed.data.name,
      sender_email: parsed.data.email,
      project_type: parsed.data.projectType,
      budget_range: parsed.data.budget || null,
      message: parsed.data.message,
      ip_hash: ipHash,
    });

    if (error) {
      return {
        ok: false,
        message: 'Could not save your inquiry right now. Please try emailing directly.',
      };
    }
  }

  // Optional Resend email notification when key configured
  const resendKey = process.env.RESEND_API_KEY;
  const adminEmail = ADMIN_EMAIL;
  let emailFailed = false;
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to: adminEmail,
        replyTo: parsed.data.email,
        subject: `[${ticketId}] ${parsed.data.projectType} from ${parsed.data.name}`,
        text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nType: ${parsed.data.projectType}\nBudget: ${parsed.data.budget || 'N/A'}\n\n${parsed.data.message}`,
      });
      emailFailed = Boolean(error);
    } catch {
      emailFailed = true;
    }
  }

  return {
    ok: true,
    ticketId,
    message: emailFailed
      ? `Message saved, but the notification email failed. Please email ${ADMIN_EMAIL} directly.`
      : admin
        ? 'Message delivered. Arpit will reply soon.'
        : 'Preview mode: validation passed! Connect Supabase/Resend env vars for live inbox delivery.',
  };
}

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

  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const salt = process.env.IP_HASH_SALT ?? 'arpit-portfolio-salt';
  const ipHash = crypto.createHash('sha256').update(`${ip}:${salt}`).digest('hex');

  const ticketId = `AD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  // Optional Supabase insert + rate limit when configured
  const admin = createAdminSupabase();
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
        message: 'Too many submissions in the last hour. Please email arpit.dalal23@vit.edu directly.',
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
  const adminEmail = process.env.ADMIN_EMAIL ?? 'arpit.dalal23@vit.edu';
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
      ? 'Message saved, but the notification email failed. Please email arpit.dalal23@vit.edu directly.'
      : admin
        ? 'Message delivered. Arpit will reply soon.'
        : 'Preview mode: validation passed! Connect Supabase/Resend env vars for live inbox delivery.',
  };
}

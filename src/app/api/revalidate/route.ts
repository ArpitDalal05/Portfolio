import crypto from 'node:crypto';
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_HMAC_SECRET;
  if (!secret) {
    return NextResponse.json({ ok: false, error: 'Webhook secret not configured' }, { status: 500 });
  }

  const signature = req.headers.get('x-signature') ?? '';
  const bodyText = await req.text();
  const expected = crypto.createHmac('sha256', secret).update(bodyText).digest('hex');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ ok: false, error: 'Invalid signature' }, { status: 401 });
  }

  const allowed = new Set(['projects', 'github', 'now', 'skills', 'settings']);
  const defaultTags = ['projects', 'github', 'now', 'skills', 'settings'];
  let tags = defaultTags;

  if (bodyText.trim()) {
    try {
      const json = JSON.parse(bodyText) as { tags?: unknown };
      if (Array.isArray(json.tags)) {
        tags = [...new Set(json.tags.filter((tag): tag is string => typeof tag === 'string' && allowed.has(tag)))];
        if (tags.length === 0) {
          return NextResponse.json({ ok: false, error: 'No valid tags provided' }, { status: 400 });
        }
      }
    } catch {
      return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
    }
  }

  tags.forEach((tag) => revalidateTag(tag));
  return NextResponse.json({ ok: true, revalidated: tags });
}

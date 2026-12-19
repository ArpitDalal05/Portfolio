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

  let tags: string[] = ['projects', 'github', 'now', 'skills', 'settings'];
  try {
    const json = JSON.parse(bodyText) as { tags?: string[] };
    if (Array.isArray(json.tags) && json.tags.length > 0) tags = json.tags;
  } catch {
    // fallback to core tags
  }

  tags.forEach((tag) => revalidateTag(tag));
  return NextResponse.json({ ok: true, revalidated: tags });
}

import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { setSetting } from '@/lib/db';

const ALLOWED_KEYS = new Set([
  'hero',
  'stats',
  'company',
  'contact',
  'footer',
  'social',
  'seo',
  'about',
  'aboutPage',
  'faqs',
  'blogs',
  'industries',
  'accessories',
  'whyChooseUs',
]);

export async function PUT(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { key } = await context.params;
  if (!ALLOWED_KEYS.has(key)) {
    return NextResponse.json({ error: 'Unknown settings key.' }, { status: 400 });
  }
  const body = await request.json().catch(() => null);
  if (body === null || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid settings payload.' }, { status: 400 });
  }
  setSetting(key, body);
  return NextResponse.json({ key, value: body });
}

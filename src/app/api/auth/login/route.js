import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { seedDatabase } from '@/lib/seed';
import { checkRateLimit, cleanText, getClientIp } from '@/lib/validate';

export async function POST(request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`login:${ip}`, 15, 15 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many login attempts. Please try again in 15 minutes.' }, { status: 429 });
  }

  seedDatabase();
  const body = await request.json().catch(() => ({}));
  const email = cleanText(body?.email, 160).toLowerCase();
  const password = String(body?.password || '');

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
  }

  const token = signToken(user);
  return NextResponse.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
}

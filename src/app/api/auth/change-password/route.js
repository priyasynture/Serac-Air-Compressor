import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request) {
  const { user, error } = verifyAdmin(request);
  if (error) return error;

  const body = await request.json().catch(() => ({}));
  const currentPassword = String(body?.currentPassword || '');
  const newPassword = String(body?.newPassword || '');

  if (!currentPassword || newPassword.length < 8) {
    return NextResponse.json(
      { error: 'Current password is required and new password must be at least 8 characters.' },
      { status: 400 }
    );
  }

  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(user.sub);
  if (!row || !bcrypt.compareSync(currentPassword, row.password_hash)) {
    return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 401 });
  }

  const hash = bcrypt.hashSync(newPassword, 10);
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, row.id);
  return NextResponse.json({ updated: true, message: 'Password updated successfully.' });
}

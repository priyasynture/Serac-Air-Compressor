import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { cleanText } from '@/lib/validate';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = verifyAdmin(request);
  if (error) return error;

  const { searchParams } = new URL(request.url);
  const q = cleanText(searchParams.get('q') || '', 120).toLowerCase();
  const status = cleanText(searchParams.get('status') || '', 20);

  let sql = 'SELECT * FROM enquiries WHERE 1=1';
  const params = [];
  if (status && ['New', 'Contacted', 'Closed'].includes(status)) {
    sql += ' AND status = ?';
    params.push(status);
  }
  if (q) {
    sql += ' AND (LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(phone) LIKE ? OR LOWER(product) LIKE ? OR LOWER(message) LIKE ?)';
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }
  sql += ' ORDER BY created_at DESC, id DESC';
  return NextResponse.json(db.prepare(sql).all(...params));
}

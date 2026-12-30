import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { cleanText } from '@/lib/validate';

export async function PATCH(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const status = cleanText(body?.status, 20);
  if (!['New', 'Contacted', 'Closed'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status. Use New, Contacted, or Closed.' }, { status: 400 });
  }
  const result = db.prepare('UPDATE enquiries SET status = ? WHERE id = ?').run(status, Number(id));
  if (result.changes === 0) return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
  return NextResponse.json(db.prepare('SELECT * FROM enquiries WHERE id = ?').get(Number(id)));
}

export async function DELETE(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { id } = await context.params;
  const result = db.prepare('DELETE FROM enquiries WHERE id = ?').run(Number(id));
  if (result.changes === 0) return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
  return NextResponse.json({ deleted: true, id: Number(id) });
}

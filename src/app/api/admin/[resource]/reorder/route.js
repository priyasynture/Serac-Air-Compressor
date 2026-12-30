import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';

const TABLES = {
  machines: 'machines',
  'spare-parts': 'spare_parts',
  oils: 'oils',
  brands: 'brands',
  manufacturing: 'manufacturing',
};

export async function PATCH(request, context) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const { resource } = await context.params;
  const table = TABLES[resource];
  if (!table) return NextResponse.json({ error: 'Resource not found.' }, { status: 404 });

  const body = await request.json().catch(() => ({}));
  const ids = Array.isArray(body?.ids) ? body.ids : [];
  if (ids.length === 0) return NextResponse.json({ error: 'ids array is required.' }, { status: 400 });

  const stmt = db.prepare(`UPDATE ${table} SET sort_order = ?, updated_at = datetime('now') WHERE id = ?`);
  ids.forEach((id, idx) => stmt.run(idx + 1, String(id)));
  return NextResponse.json({ reordered: true, count: ids.length });
}

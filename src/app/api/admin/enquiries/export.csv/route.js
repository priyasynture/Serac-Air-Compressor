import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { sanitizeCsvCell } from '@/lib/validate';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  const rows = db
    .prepare('SELECT id, name, phone, email, product, message, status, created_at FROM enquiries ORDER BY id DESC')
    .all();
  const header = ['ID', 'Name', 'Phone', 'Email', 'Product', 'Message', 'Status', 'Created At']
    .map(sanitizeCsvCell)
    .join(',');
  const lines = rows.map((r) =>
    [r.id, r.name, r.phone, r.email, r.product, r.message, r.status, r.created_at]
      .map(sanitizeCsvCell)
      .join(',')
  );
  return new NextResponse([header, ...lines].join('\r\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="serac-enquiries.csv"',
    },
  });
}

import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = verifyAdmin(request);
  if (error) return error;

  const count = (table) => db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get().c;
  const newEnquiries = db.prepare("SELECT COUNT(*) AS c FROM enquiries WHERE status = 'New'").get().c;
  return NextResponse.json({
    machines: count('machines'),
    spareParts: count('spare_parts'),
    oils: count('oils'),
    brands: count('brands'),
    manufacturing: count('manufacturing'),
    enquiries: count('enquiries'),
    newEnquiries,
  });
}

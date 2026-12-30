import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';
import { getAllSettings } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = verifyAdmin(request);
  if (error) return error;
  return NextResponse.json(getAllSettings());
}

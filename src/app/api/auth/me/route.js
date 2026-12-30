import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/auth';

export async function GET(request) {
  const { user, error } = verifyAdmin(request);
  if (error) return error;
  return NextResponse.json({ user });
}

import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { UPLOADS_DIR } from '@/lib/db';

const MIME = {
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

export async function GET(_request, context) {
  const { filename } = await context.params;
  const safeName = path.basename(String(filename || ''));
  const filePath = path.join(UPLOADS_DIR, safeName);

  if (!safeName || !fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found.' }, { status: 404 });
  }

  const ext = path.extname(safeName).toLowerCase();
  const data = fs.readFileSync(filePath);
  return new NextResponse(data, {
    status: 200,
    headers: {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

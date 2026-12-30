import crypto from 'node:crypto';
import path from 'node:path';
import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { verifyAdmin } from '@/lib/auth';
import { IS_SERVERLESS, UPLOADS_DIR } from '@/lib/db';

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(request) {
  const { error } = verifyAdmin(request);
  if (error) return error;

  try {
    const formData = await request.formData();
    const file = formData.get('image');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json({ error: 'Only JPG, PNG, and WEBP images are allowed.' }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 5 MB or smaller.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const slug = crypto.randomBytes(8).toString('hex');
    const isPng = file.type === 'image/png';
    const ext = isPng ? 'png' : 'webp';
    const filename = `${Date.now()}-${slug}.${ext}`;
    const outputPath = path.join(UPLOADS_DIR, filename);

    const pipeline = sharp(buffer)
      .rotate()
      .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true });

    if (isPng) {
      await pipeline.png({ compressionLevel: 8 }).toFile(outputPath);
    } else {
      await pipeline.webp({ quality: 84 }).toFile(outputPath);
    }

    const url = IS_SERVERLESS ? `/api/uploads/${filename}` : `/uploads/${filename}`;
    return NextResponse.json({ url, filename }, { status: 201 });
  } catch (err) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: 'Failed to process uploaded image.' }, { status: 500 });
  }
}

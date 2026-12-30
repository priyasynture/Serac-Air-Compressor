import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp, validateEnquiry } from '@/lib/validate';

function getMailer() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

export async function POST(request) {
  const ip = getClientIp(request);
  if (!checkRateLimit(`enquiry:${ip}`, 10, 10 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many enquiries submitted. Please try again shortly.' }, { status: 429 });
  }

  const body = await request.json().catch(() => ({}));
  const result = validateEnquiry(body);
  if (!result.valid) {
    return NextResponse.json({ error: 'Validation failed.', errors: result.errors }, { status: 400 });
  }

  const { name, phone, email, product, message } = result.data;
  try {
    const info = db
      .prepare("INSERT INTO enquiries (name, phone, email, product, message, status) VALUES (?, ?, ?, ?, ?, 'New')")
      .run(name, phone, email, product, message);

    const mailer = getMailer();
    let emailSent = false;
    if (mailer) {
      try {
        await mailer.sendMail({
          from: process.env.SMTP_USER,
          to: process.env.NOTIFY_EMAIL || 'seracairindia@gmail.com',
          subject: `New Website Enquiry: ${product}`,
          text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProduct: ${product}\n\nMessage:\n${message}`,
        });
        emailSent = true;
      } catch (mailErr) {
        console.warn('Email notification failed:', mailErr.message);
      }
    }

    return NextResponse.json(
      { id: Number(info.lastInsertRowid), status: 'New', emailSent, message: 'Enquiry saved successfully.' },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/enquiries error:', err);
    return NextResponse.json({ error: 'Failed to save enquiry.' }, { status: 500 });
  }
}

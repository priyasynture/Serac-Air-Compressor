export function cleanText(value, maxLen = 1000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function cleanUrl(value, maxLen = 500) {
  const s = cleanText(value, maxLen);
  if (!s) return '';
  if (
    s.startsWith('/') ||
    s.startsWith('https://') ||
    s.startsWith('http://') ||
    s.startsWith('tel:') ||
    s.startsWith('mailto:')
  ) {
    return s;
  }
  return '';
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function sanitizeCsvCell(value) {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function validateEnquiry(body = {}) {
  const name = cleanText(body.name, 120);
  const phone = cleanText(body.phone, 30);
  const email = cleanText(body.email, 160);
  const product = cleanText(body.product, 200);
  const message = cleanText(body.message, 2000);

  const errors = {};
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!product) errors.product = 'Please select a product or spare part.';
  if (message.length < 10) {
    errors.message = 'Please enter your requirement details (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, phone, email, product, message },
  };
}

// Simple in-memory rate limiter for Next.js route handlers
const buckets = globalThis.__seracRateBuckets || new Map();
globalThis.__seracRateBuckets = buckets;

export function checkRateLimit(key, max = 10, windowMs = 600000) {
  const now = Date.now();
  const entry = buckets.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  buckets.set(key, entry);
  return entry.count <= max;
}

export function getClientIp(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local'
  );
}

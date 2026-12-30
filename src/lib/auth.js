import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-change-jwt-secret-serac-air';

export function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
}

export function verifyAdmin(request) {
  const header = request.headers.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    return { user: null, error: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }) };
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return { user: payload, error: null };
  } catch {
    return { user: null, error: NextResponse.json({ error: 'Invalid or expired session token.' }, { status: 401 }) };
  }
}

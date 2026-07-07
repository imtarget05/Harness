import { createHmac, timingSafeEqual } from 'node:crypto';

export interface JwtClaims {
  sub: string;
  roles?: string[];
  exp?: number;
  iat?: number;
  [key: string]: unknown;
}

function base64UrlDecode(value: string): string {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padding = '='.repeat((4 - (normalized.length % 4)) % 4);
  return Buffer.from(normalized + padding, 'base64').toString('utf8');
}

function base64UrlEncode(value: string | Buffer): string {
  return Buffer.from(value)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) {
    return false;
  }

  return timingSafeEqual(left, right);
}

function verifyJwtHmac(token: string, secret: string): JwtClaims | null {
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }

  try {
    const [encodedHeader, encodedPayload, signature] = parts;
    const header = JSON.parse(base64UrlDecode(encodedHeader)) as { alg?: string };
    if (header.alg !== 'HS256') {
      return null;
    }

    const expectedSignature = createHmac('sha256', secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest();
    const actualSignature = Buffer.from(signature.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

    if (!safeEqual(base64UrlEncode(expectedSignature), signature) && !timingSafeEqual(expectedSignature, actualSignature)) {
      return null;
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as JwtClaims;
    const now = Math.floor(Date.now() / 1000);
    if (typeof payload.exp === 'number' && payload.exp < now) {
      return null;
    }
    if (typeof payload.iat === 'number' && payload.iat > now + 60) {
      return null;
    }

    return payload.sub ? payload : null;
  } catch {
    return null;
  }
}

export function authenticate(token: string, secret = process.env.JWT_SECRET ?? 'default-secret'): string | null {
  return verifyJwtHmac(token, secret)?.sub ?? null;
}

export function authenticateToken(token: string, secret = process.env.JWT_SECRET ?? 'default-secret'): JwtClaims | null {
  return verifyJwtHmac(token, secret);
}
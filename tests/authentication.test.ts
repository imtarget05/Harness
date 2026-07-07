import { authenticate, authenticateToken } from '../src/gateway/authentication';
import { createHmac } from 'node:crypto';

function base64UrlEncode(value: string): string {
    return Buffer.from(value)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}

function signJwt(secret: string, payload: Record<string, unknown>): string {
    const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = base64UrlEncode(JSON.stringify(payload));
    const signature = createHmac('sha256', secret)
        .update(`${header}.${body}`)
        .digest('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');

    return `${header}.${body}.${signature}`;
}

describe('authentication', () => {
    it('validates signed tokens', () => {
        const secret = 'test-secret';
        const token = signJwt(secret, { sub: 'user-1', exp: Math.floor(Date.now() / 1000) + 60 });

        expect(authenticate(token, secret)).toBe('user-1');
        expect(authenticateToken(token, secret)?.sub).toBe('user-1');
    });

    it('rejects invalid signatures', () => {
        const token = signJwt('secret-a', { sub: 'user-2' });
        expect(authenticate(token, 'secret-b')).toBeNull();
    });
});
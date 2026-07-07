"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const authentication_1 = require("../src/gateway/authentication");
const node_crypto_1 = require("node:crypto");
function base64UrlEncode(value) {
    return Buffer.from(value)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}
function signJwt(secret, payload) {
    const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const body = base64UrlEncode(JSON.stringify(payload));
    const signature = (0, node_crypto_1.createHmac)('sha256', secret)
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
        expect((0, authentication_1.authenticate)(token, secret)).toBe('user-1');
        expect((0, authentication_1.authenticateToken)(token, secret)?.sub).toBe('user-1');
    });
    it('rejects invalid signatures', () => {
        const token = signJwt('secret-a', { sub: 'user-2' });
        expect((0, authentication_1.authenticate)(token, 'secret-b')).toBeNull();
    });
});

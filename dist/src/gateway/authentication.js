"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.authenticateToken = authenticateToken;
const node_crypto_1 = require("node:crypto");
function base64UrlDecode(value) {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padding = '='.repeat((4 - (normalized.length % 4)) % 4);
    return Buffer.from(normalized + padding, 'base64').toString('utf8');
}
function base64UrlEncode(value) {
    return Buffer.from(value)
        .toString('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');
}
function safeEqual(a, b) {
    const left = Buffer.from(a);
    const right = Buffer.from(b);
    if (left.length !== right.length) {
        return false;
    }
    return (0, node_crypto_1.timingSafeEqual)(left, right);
}
function verifyJwtHmac(token, secret) {
    const parts = token.split('.');
    if (parts.length !== 3) {
        return null;
    }
    try {
        const [encodedHeader, encodedPayload, signature] = parts;
        const header = JSON.parse(base64UrlDecode(encodedHeader));
        if (header.alg !== 'HS256') {
            return null;
        }
        const expectedSignature = (0, node_crypto_1.createHmac)('sha256', secret)
            .update(`${encodedHeader}.${encodedPayload}`)
            .digest();
        const actualSignature = Buffer.from(signature.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
        if (!safeEqual(base64UrlEncode(expectedSignature), signature) && !(0, node_crypto_1.timingSafeEqual)(expectedSignature, actualSignature)) {
            return null;
        }
        const payload = JSON.parse(base64UrlDecode(encodedPayload));
        const now = Math.floor(Date.now() / 1000);
        if (typeof payload.exp === 'number' && payload.exp < now) {
            return null;
        }
        if (typeof payload.iat === 'number' && payload.iat > now + 60) {
            return null;
        }
        return payload.sub ? payload : null;
    }
    catch {
        return null;
    }
}
function authenticate(token, secret = process.env.JWT_SECRET ?? 'default-secret') {
    return verifyJwtHmac(token, secret)?.sub ?? null;
}
function authenticateToken(token, secret = process.env.JWT_SECRET ?? 'default-secret') {
    return verifyJwtHmac(token, secret);
}

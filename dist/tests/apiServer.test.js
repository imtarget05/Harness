"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = __importDefault(require("node:http"));
const server_1 = require("../src/api/server");
function request(server, method, path, body, headers = {}) {
    return new Promise((resolve, reject) => {
        const address = server.address();
        if (!address || typeof address === 'string') {
            reject(new Error('Server is not listening on a port'));
            return;
        }
        const payload = body ? JSON.stringify(body) : undefined;
        const req = node_http_1.default.request({
            hostname: '127.0.0.1',
            port: address.port,
            path,
            method,
            headers: {
                'Content-Type': 'application/json',
                ...(payload ? { 'Content-Length': Buffer.byteLength(payload).toString() } : {}),
                ...headers,
            },
        }, (res) => {
            const chunks = [];
            res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
            res.on('end', () => {
                resolve({ statusCode: res.statusCode ?? 0, body: Buffer.concat(chunks).toString('utf8') });
            });
        });
        req.on('error', reject);
        if (payload) {
            req.write(payload);
        }
        req.end();
    });
}
describe('Harness API server', () => {
    it('serves health and task routes', async () => {
        const server = (0, server_1.createHarnessServer)({
            orchestrator: {
                handle: jest.fn(async () => ({ selectedAgent: 'MockAgent', explanation: 'ok' })),
            },
        });
        await new Promise((resolve) => server.listen(0, resolve));
        try {
            const health = await request(server, 'GET', '/healthz');
            expect(health.statusCode).toBe(200);
            const task = await request(server, 'POST', '/v1/tasks', { input: 'demo task' });
            expect(task.statusCode).toBe(200);
            expect(JSON.parse(task.body).decision.selectedAgent).toBe('MockAgent');
        }
        finally {
            await new Promise((resolve) => server.close(() => resolve()));
        }
    });
});

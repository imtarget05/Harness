import http from 'node:http';
import { createHarnessServer } from '../src/api/server';

function request(server: http.Server, method: string, path: string, body?: unknown, headers: Record<string, string> = {}): Promise<{ statusCode: number; body: string }> {
    return new Promise((resolve, reject) => {
        const address = server.address();
        if (!address || typeof address === 'string') {
            reject(new Error('Server is not listening on a port'));
            return;
        }

        const payload = body ? JSON.stringify(body) : undefined;
        const req = http.request(
            {
                hostname: '127.0.0.1',
                port: address.port,
                path,
                method,
                headers: {
                    'Content-Type': 'application/json',
                    ...(payload ? { 'Content-Length': Buffer.byteLength(payload).toString() } : {}),
                    ...headers,
                },
            },
            (res) => {
                const chunks: Buffer[] = [];
                res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
                res.on('end', () => {
                    resolve({ statusCode: res.statusCode ?? 0, body: Buffer.concat(chunks).toString('utf8') });
                });
            }
        );

        req.on('error', reject);
        if (payload) {
            req.write(payload);
        }
        req.end();
    });
}

describe('Harness API server', () => {
    it('serves health and task routes', async () => {
        const server = createHarnessServer({
            orchestrator: {
                handle: jest.fn(async () => ({ selectedAgent: 'MockAgent', explanation: 'ok' })),
            } as never,
        });

        await new Promise<void>((resolve) => server.listen(0, resolve));

        try {
            const health = await request(server, 'GET', '/healthz');
            expect(health.statusCode).toBe(200);

            const task = await request(server, 'POST', '/v1/tasks', { input: 'demo task' });
            expect(task.statusCode).toBe(200);
            expect(JSON.parse(task.body).decision.selectedAgent).toBe('MockAgent');
        } finally {
            await new Promise<void>((resolve) => server.close(() => resolve()));
        }
    });
});
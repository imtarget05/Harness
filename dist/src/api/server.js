"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHarnessServer = createHarnessServer;
exports.startHarnessServer = startHarnessServer;
const node_http_1 = __importDefault(require("node:http"));
const node_url_1 = require("node:url");
const orchestrator_1 = require("../orchestrator");
const authentication_1 = require("../gateway/authentication");
const rateLimit_1 = require("../gateway/rateLimit");
async function readJsonBody(request) {
    const chunks = [];
    for await (const chunk of request) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    if (chunks.length === 0) {
        return {};
    }
    const raw = Buffer.concat(chunks).toString('utf8');
    try {
        return JSON.parse(raw);
    }
    catch {
        throw new Error('Request body must be valid JSON');
    }
}
function sendJson(response, statusCode, payload) {
    response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify(payload));
}
function resolveUserId(authorizationHeader, authSecret) {
    if (!authorizationHeader?.startsWith('Bearer ')) {
        return null;
    }
    return (0, authentication_1.authenticate)(authorizationHeader.slice('Bearer '.length), authSecret);
}
function createHarnessServer(options = {}) {
    const orchestrator = options.orchestrator ?? new orchestrator_1.Orchestrator();
    const authSecret = options.authSecret ?? process.env.JWT_SECRET ?? 'default-secret';
    return node_http_1.default.createServer(async (request, response) => {
        if (!request.url || !request.method) {
            sendJson(response, 400, { error: 'Invalid request' });
            return;
        }
        const url = new node_url_1.URL(request.url, 'http://127.0.0.1');
        if (request.method === 'GET' && url.pathname === '/healthz') {
            sendJson(response, 200, { ok: true, service: 'harness-api' });
            return;
        }
        if (request.method === 'POST' && url.pathname === '/v1/tasks') {
            try {
                const userId = resolveUserId(request.headers.authorization, authSecret) ?? 'anonymous';
                if (!(0, rateLimit_1.checkRateLimit)(userId)) {
                    sendJson(response, 429, { error: 'Rate limit exceeded' });
                    return;
                }
                const body = await readJsonBody(request);
                const input = typeof body.input === 'string' ? body.input : '';
                if (!input) {
                    sendJson(response, 400, { error: 'Missing input' });
                    return;
                }
                const decision = await orchestrator.handle({ input });
                sendJson(response, 200, { decision, userId });
            }
            catch (error) {
                sendJson(response, 400, {
                    error: error instanceof Error ? error.message : 'Failed to process request',
                });
            }
            return;
        }
        sendJson(response, 404, { error: 'Not found' });
    });
}
function startHarnessServer(options = {}) {
    const server = createHarnessServer(options);
    const port = options.port ?? Number(process.env.PORT ?? 3000);
    server.listen(port, () => {
        console.log(`Harness API listening on port ${port}`);
    });
    return server;
}
if (require.main === module) {
    startHarnessServer();
}

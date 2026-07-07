import http, { IncomingMessage, ServerResponse } from 'node:http';
import { URL } from 'node:url';
import { Orchestrator } from '../orchestrator';
import { authenticate } from '../gateway/authentication';
import { checkRateLimit } from '../gateway/rateLimit';

export interface HarnessServerOptions {
  port?: number;
  orchestrator?: Orchestrator;
  authSecret?: string;
}

async function readJsonBody(request: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    throw new Error('Request body must be valid JSON');
  }
}

function sendJson(response: ServerResponse, statusCode: number, payload: unknown): void {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

function resolveUserId(authorizationHeader: string | undefined, authSecret: string): string | null {
  if (!authorizationHeader?.startsWith('Bearer ')) {
    return null;
  }

  return authenticate(authorizationHeader.slice('Bearer '.length), authSecret);
}

export function createHarnessServer(options: HarnessServerOptions = {}): http.Server {
  const orchestrator = options.orchestrator ?? new Orchestrator();
  const authSecret = options.authSecret ?? process.env.JWT_SECRET ?? 'default-secret';

  return http.createServer(async (request, response) => {
    if (!request.url || !request.method) {
      sendJson(response, 400, { error: 'Invalid request' });
      return;
    }

    const url = new URL(request.url, 'http://127.0.0.1');

    if (request.method === 'GET' && url.pathname === '/healthz') {
      sendJson(response, 200, { ok: true, service: 'harness-api' });
      return;
    }

    if (request.method === 'POST' && url.pathname === '/v1/tasks') {
      try {
        const userId = resolveUserId(request.headers.authorization, authSecret) ?? 'anonymous';
        if (!checkRateLimit(userId)) {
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
      } catch (error) {
        sendJson(response, 400, {
          error: error instanceof Error ? error.message : 'Failed to process request',
        });
      }
      return;
    }

    sendJson(response, 404, { error: 'Not found' });
  });
}

export function startHarnessServer(options: HarnessServerOptions = {}): http.Server {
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
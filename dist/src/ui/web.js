"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebUI = void 0;
const node_http_1 = __importDefault(require("node:http"));
const node_url_1 = require("node:url");
function renderDashboard(title) {
    const now = new Date().toISOString();
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
    <style>
      :root { color-scheme: dark; font-family: Inter, system-ui, sans-serif; }
      body { margin: 0; min-height: 100vh; background: linear-gradient(135deg, #0b1020, #18233d 55%, #0c1728); color: #ecf2ff; }
      main { max-width: 1080px; margin: 0 auto; padding: 48px 24px; }
      .card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 18px; padding: 24px; box-shadow: 0 24px 80px rgba(0,0,0,0.25); }
      h1 { margin-top: 0; font-size: clamp(2rem, 5vw, 3.75rem); }
      .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); margin-top: 20px; }
      .panel { padding: 18px; border-radius: 14px; background: rgba(12,18,32,0.72); border: 1px solid rgba(255,255,255,0.08); }
      .muted { color: #a8b3cf; }
      code { background: rgba(255,255,255,0.08); padding: 2px 8px; border-radius: 999px; }
    </style>
  </head>
  <body>
    <main>
      <div class="card">
        <h1>${title}</h1>
        <p class="muted">Harness orchestration UI is running. Use this dashboard to inspect runtime health and workflow entry points.</p>
        <div class="grid">
          <div class="panel"><strong>Status</strong><br /><span class="muted">Ready</span></div>
          <div class="panel"><strong>Pipeline</strong><br /><span class="muted">Requirement → Deploy</span></div>
          <div class="panel"><strong>Updated</strong><br /><span class="muted">${now}</span></div>
          <div class="panel"><strong>Endpoints</strong><br /><span class="muted"><code>/healthz</code> <code>/v1/tasks</code></span></div>
        </div>
      </div>
    </main>
  </body>
</html>`;
}
class WebUI {
    constructor(options = {}) {
        this.options = options;
    }
    start() {
        const port = this.options.port ?? Number(process.env.UI_PORT ?? 4173);
        const title = this.options.title ?? 'Harness Control Plane';
        const server = node_http_1.default.createServer((request, response) => {
            const url = new node_url_1.URL(request.url ?? '/', 'http://127.0.0.1');
            if (request.method === 'GET' && url.pathname === '/healthz') {
                response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                response.end(JSON.stringify({ ok: true, service: 'harness-ui' }));
                return;
            }
            response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            response.end(renderDashboard(title));
        });
        server.listen(port, () => {
            console.log(`Harness UI listening on port ${port}`);
        });
        return server;
    }
}
exports.WebUI = WebUI;

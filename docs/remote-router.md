# Remote 9router Integration

Harness now supports routing decisions via a remote **9router** service.

## Configuration

- **API URL**: `https://ricccag.abc-tunnel.us/v1/route`
- **API Key**: `sk-1d9c06ffbc193ca5-i4j0h1-bd8a0325`

These values are hard‑coded in `src/services/router/9router-adapter.ts`.  
Replace them with environment variables for production use.

## How it works

1. **Orchestrator** builds a `TaskContext` from the incoming `TaskRequest`.
2. `CapabilityRegistry` discovers all plugins under the `plugins/` folder (each plugin must contain a `manifest.json`).
3. `findRoute` sends the context and the list of plugin manifests to the remote 9router endpoint.
4. Remote service returns a `RouteDecision` containing:
   - `selectedAgent`
   - `selectedTools`
   - `strategy`
   - `confidence`
   - `explanation`
5. Orchestrator receives the decision and proceeds to the executor layer (not shown here).

## Adding a new plugin/project

1. Create a folder under `plugins/`, e.g. `plugins/my-plugin/`.
2. Add a `manifest.json` describing the plugin (see `plugins/example/manifest.json` for reference).
3. The plugin will be automatically discovered at runtime and considered by the remote router.

## Testing

A Jest test suite is provided in `tests/router.test.ts`.  
It mocks the remote API to verify both successful routing and fallback behavior.

Run tests with:

```bash
npm test
```

## Future improvements

- Load `API_URL` and `API_KEY` from environment variables or a config file.
- Add caching layer for routing decisions.
- Expose router health endpoint.
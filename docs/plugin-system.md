# Plugin System Spec

## 1. Purpose
Plugin system giúp Harness mở rộng capability mà không làm phình lõi. Mọi capability quan trọng phải được biểu diễn như plugin hoặc adapter có contract rõ ràng.

## 2. Plugin Categories
- Tool plugin: thao tác file, terminal, browser, DB, API.
- Model plugin: LLM provider, embedding provider, reranker.
- Memory plugin: session store, vector store, archival store.
- Router plugin: rule-based hoặc learned routing.
- Guardrail plugin: policy, safety, redaction, validation.
- Renderer plugin: format response cho CLI, UI, markdown, JSON.
- Connector plugin: MCP server, remote service, custom integration.

## 3. Plugin Manifest
Mỗi plugin phải có manifest mô tả:
- id
- version
- category
- capabilities
- required permissions
- input schema
- output schema
- dependencies
- lifecycle hooks
- compatibility constraints

## 4. Plugin Lifecycle
1. Discover
2. Validate manifest
3. Resolve dependencies
4. Authorize permissions
5. Initialize
6. Register capabilities
7. Execute
8. Shutdown

## 5. Discovery Rules
- Plugin có thể đến từ file system, package registry, hoặc remote connector.
- Discovery không được tự ý chạy code trước khi manifest pass validation.
- Duplicate plugin id phải bị reject hoặc namespace hóa rõ ràng.

## 6. Execution Contract
- Input phải khớp schema.
- Output phải được normalize thành cấu trúc chung.
- Tool execution phải có timeout, retry policy, and cancellation token.
- Side effects cần được sandbox hoặc broker qua adapter.

## 7. Permission Model
- Mỗi plugin khai báo scope tối thiểu.
- Scope được kiểm tra ở policy layer trước khi execute.
- Plugin không thể tự nâng quyền.
- Các action nhạy cảm cần approval hoặc audit.

## 8. Isolation Model
- Plugin runtime phải giới hạn blast radius.
- Plugin lỗi không được làm sập orchestrator.
- Plugin có thể bị disable động nếu vi phạm policy.

## 9. Versioning Rules
- Manifest và contract phải versioned semantically.
- Breaking change phải tăng major version.
- Framework phải hỗ trợ nhiều plugin version nếu không xung đột runtime.

## 10. Recommended Plugin Registry API
- `register(plugin)`
- `unregister(pluginId)`
- `resolve(capability)`
- `list(category)`
- `validate(manifest)`
- `authorize(pluginId, context)`

## 11. Example Plugin Set
- filesystem
- terminal
- browser
- search
- docs-store
- vector-store
- sqlite-db
- http-client
- policy-guard
- response-renderer

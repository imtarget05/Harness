# API Spec

## 1. API Goals
API của Harness phải đủ rõ để:
- nhúng framework vào app khác,
- gọi từ CLI hoặc service,
- kiểm thử từng module,
- thay thế implementation mà không đổi contract.

## 2. Public Module Boundaries
### 2.1 Core API
- createTask
- runTask
- cancelTask
- getTaskStatus
- getTaskResult
- registerPlugin
- unregisterPlugin
- listPlugins
- configurePolicy
- configureMemory

### 2.2 Internal Service Contracts
- IntentService
- ContextService
- RouterService
- PlannerService
- ExecutorService
- MemoryService
- PolicyService
- EvaluationService
- ResponseService
- TelemetryService

## 3. Common Data Objects
### 3.1 TaskRequest
- id
- input
- userContext
- workspaceContext
- metadata
- constraints
- expectedOutput

### 3.2 TaskContext
- request
- intent
- memory
- policy
- availableCapabilities
- routeDecision
- plan
- executionState

### 3.3 TaskResult
- status
- output
- artifacts
- citations
- warnings
- errors
- traceId

### 3.4 RouteDecision
- primaryTarget
- alternates
- tools
- confidence
- reasons
- policyFlags

### 3.5 PlanGraph
- nodes
- edges
- concurrencyGroups
- dependencies
- retryPolicy

## 4. Interface Between Modules
### Entry -> Intent
- Input: raw request
- Output: intent, entities, complexity, language

### Intent -> Context
- Input: intent + request
- Output: augmented context + retrieved memory

### Context -> Policy
- Input: context
- Output: allow, deny, requireApproval, or redact directives

### Policy -> Router
- Input: approved context + capability registry
- Output: route decision

### Router -> Planner
- Input: route decision + task context
- Output: plan graph

### Planner -> Executor
- Input: plan graph
- Output: step execution results

### Executor -> Evaluator
- Input: execution results
- Output: quality assessment

### Evaluator -> Response
- Input: assessment + results
- Output: final response payload

### Response -> Memory
- Input: approved artifacts and summary
- Output: persisted memory writes

## 5. Error Model
Mọi lỗi public nên có cấu trúc ổn định:
- code
- message
- source
- severity
- recoverable
- traceId
- remediation

## 6. Event Model
Framework nên phát event chuẩn cho observability:
- task.created
- intent.analyzed
- context.loaded
- policy.checked
- route.selected
- plan.created
- step.started
- step.completed
- step.failed
- memory.written
- task.completed
- task.failed

## 7. Coding and API Standards
- Contract-first, implementation-second.
- Breaking change phải versioned.
- Public API phải backward compatible trong cùng major version.
- Input validation ở boundary.
- Output phải ổn định, typed, and documented.
- Không rò rỉ internal transport details qua public API.
- Tên event, error code, and capability id phải snake_case hoặc dot.notation nhất quán trong toàn framework.

## 8. Recommended Package Layout
- `core`
- `orchestrator`
- `router`
- `planner`
- `executor`
- `memory`
- `policy`
- `plugins`
- `telemetry`
- `adapters`
- `cli`
- `sdk`

## 9. Acceptance Criteria for the API Layer
- Có thể khởi tạo runtime bằng một config object.
- Có thể đăng ký plugin mà không sửa lõi.
- Có thể chạy task end-to-end chỉ qua public API.
- Có thể thay router hoặc memory backend bằng implementation khác qua contract tương đương.

# Workflow Spec

## 1. End-to-End Flow
1. User creates a request.
2. Entry layer normalizes the request into a `TaskRequest`.
3. Intent service extracts intent, entities, language, complexity, and constraints.
4. Context service loads session memory, workspace context, and relevant artifacts.
5. Policy service validates permission and safety constraints.
6. Router chooses the best execution strategy and destination agents/plugins.
7. Planner decomposes the task into a task graph.
8. Executor runs steps sequentially or in parallel.
9. Memory writer stores approved memory artifacts.
10. Evaluator checks quality, safety, and completion status.
11. Response builder formats the final answer.
12. Telemetry writes trace, logs, metrics, and audit records.

## 2. Task Lifecycle
### 2.1 Created
Request is accepted and validated at the boundary.

### 2.2 Analyzed
Intent and context are extracted.

### 2.3 Routed
A route decision is produced.

### 2.4 Planned
A step graph is generated.

### 2.5 Executing
Tools, models, or connectors are invoked.

### 2.6 Evaluated
Outputs are checked against acceptance rules.

### 2.7 Responded
A final response is generated for the user.

### 2.8 Persisted
Relevant memory and audit data are stored.

## 3. Control Flow Rules
- Nếu policy fail trước khi execute, task phải dừng hoặc yêu cầu approval.
- Nếu executor fail ở một node, planner có thể retry, replan, hoặc switch route.
- Nếu evaluator không đạt, response builder không được phát hành output như final.
- Nếu memory write không an toàn, chỉ log event chứ không persist dữ liệu nhạy cảm.

## 4. Parallelism Rules
- Chỉ những node độc lập về dữ liệu mới được chạy song song.
- Node có effect lên cùng tài nguyên phải serialized.
- Parallel step phải có timeout riêng và aggregation rule rõ ràng.

## 5. Retry and Fallback Rules
- Retry chỉ dùng cho lỗi tạm thời, không dùng cho lỗi policy hoặc validation.
- Fallback có thể chuyển sang agent khác, model khác, hoặc strategy khác.
- Mọi retry/fallback phải ghi reason code.

## 6. Streaming Rules
- Kết quả trung gian có thể stream nếu không vi phạm policy.
- Final response chỉ được phát hành sau evaluation.
- Streaming output phải tách biệt với persisted memory.

## 7. Failure Modes
- Invalid input: reject early.
- Permission denied: stop and explain.
- Tool unavailable: fallback or retry.
- Ambiguous intent: ask clarifying question or replan.
- Unsafe output: redact, regenerate, or block.
- Insufficient context: retrieve more memory or ask user.

## 8. Sequence Summary
```mermaid
flowchart LR
  A[Request] --> B[Intent & Context]
  B --> C[Policy Check]
  C --> D[Router]
  D --> E[Planner]
  E --> F[Executor]
  F --> G[Evaluator]
  G --> H[Response Builder]
  H --> I[Memory Writer]
  I --> J[Telemetry]
```

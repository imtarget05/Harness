# Epic Backlog Spec

## 1. Purpose
Tài liệu này chia Harness thành các epic triển khai để hiện thực hóa framework theo từng lát cắt có thể kiểm thử, không đi từ code sớm.

## 2. Delivery Rules
- Mỗi epic phải có phạm vi rõ ràng, đầu ra đo được, và interface tối thiểu.
- Một epic không nên phụ thuộc vào quá nhiều epic khác trước khi có thể tạo giá trị.
- Ưu tiên xây contract và runtime lõi trước, sau đó mới đến các capability chuyên biệt.
- Mọi epic phải kết thúc bằng acceptance criteria tối thiểu.

## 3. Epic 1 — Core Harness
### Scope
- Request lifecycle
- Context model
- Dependency injection
- Event bus
- Config loading
- Task state management

### Goal
Tạo runtime lõi để mọi module khác có thể chạy trên một nền tảng thống nhất.

### Depends On
- None

### Acceptance Criteria
- Có thể khởi tạo runtime từ config.
- Có thể tạo, chạy, theo dõi và hủy một task.
- Có event bus để phát và nghe lifecycle events.
- Context có thể truyền xuyên suốt các module.

## 4. Epic 2 — Router
### Scope
- Intent detection
- Rule router
- Semantic router
- LLM router
- Route explanation
- Fallback routing

### Goal
Chọn agent, plugin, hoặc strategy phù hợp cho mỗi task với khả năng giải thích được quyết định.

### Depends On
- Epic 1

### Acceptance Criteria
- Router nhận context và trả route decision ổn định.
- Có ít nhất rule-based và semantic routing.
- Có cơ chế fallback khi confidence thấp hoặc capability thiếu.

## 5. Epic 3 — Tool Runtime
### Scope
- Tool Registry
- Tool Interface
- MCP Client
- Permission enforcement
- Tool sandboxing
- Tool execution contract

### Goal
Chuẩn hóa cách đăng ký, gọi và cô lập tools trong hệ thống.

### Depends On
- Epic 1

### Acceptance Criteria
- Có thể đăng ký và resolve tool qua registry.
- Tool invocation đi qua interface thống nhất.
- Permission được kiểm tra trước khi execute.
- MCP client có thể kết nối connector bên ngoài.

## 6. Epic 4 — Agent Runtime
### Scope
- BaseAgent
- Agent Registry
- Agent Lifecycle
- Agent capabilities
- Agent context injection

### Goal
Định nghĩa model agent chuẩn để framework có thể chạy nhiều agent khác nhau một cách nhất quán.

### Depends On
- Epic 1
- Epic 3

### Acceptance Criteria
- Có base agent contract.
- Có thể register, instantiate và shutdown agent.
- Agent được inject context, tools và policy đúng chuẩn.

## 7. Epic 5 — Workflow Engine
### Scope
- Sequential execution
- Parallel execution
- DAG execution
- Retry policy
- Timeout handling
- Cancellation

### Goal
Chạy task graph một cách an toàn, có khả năng mở rộng và chịu lỗi.

### Depends On
- Epic 1
- Epic 3

### Acceptance Criteria
- Có thể chạy workflow tuần tự và song song.
- Có DAG with dependencies.
- Có retry/backoff và cancellation.

## 8. Epic 6 — Memory
### Scope
- Session memory
- Long-term memory
- Vector store
- Memory write policy
- Retrieval pipeline
- Summarization and compaction

### Goal
Lưu và truy xuất ngữ cảnh theo policy, phục vụ tái sử dụng qua nhiều phiên.

### Depends On
- Epic 1
- Epic 3
- Epic 5

### Acceptance Criteria
- Có session and long-term memory.
- Có retrieval theo context.
- Write policy chặn dữ liệu nhạy cảm nếu chưa được phép.

## 9. Epic 7 — Observability
### Scope
- Logging
- Metrics
- Trace
- Audit logs
- Usage analytics

### Goal
Theo dõi được hành vi runtime, debug được luồng xử lý, và đo được chất lượng hệ thống.

### Depends On
- Epic 1

### Acceptance Criteria
- Mọi task có trace id.
- Có log và metric cho lifecycle chính.
- Có audit trail cho action nhạy cảm.

## 10. Recommended Implementation Order
1. Core Harness
2. Tool Runtime
3. Router
4. Workflow Engine
5. Agent Runtime
6. Memory
7. Observability

## 11. Backlog Notes
- Nếu muốn tối ưu time-to-first-value, có thể ghép Tool Runtime và Router sau Core Harness.
- Nếu muốn nhấn mạnh khả năng nhúng framework, ưu tiên Core Harness và Observability trước.
- Nếu mục tiêu là agent-driven product, có thể đẩy Agent Runtime lên trước Memory.

## 12. Task Breakdown Layer
Giai đoạn 3 phải được tách tiếp thành các task nhỏ, độc lập, có output rõ ràng và có thể giao cho AI thực hiện từng phần. Xem [tasks.md](tasks.md) để có template và backlog mẫu.
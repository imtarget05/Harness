# Task Breakdown Spec

## 1. Purpose
Tài liệu này chuyển mỗi epic thành các task nhỏ, rõ phạm vi, rõ đầu ra, để AI có thể hiện thực hóa từng phần mà không cần ôm cả framework.

## 2. Task Design Rules
- Mỗi task chỉ giải quyết một lát cắt duy nhất.
- Task phải có input, goal, constraints và output artifacts rõ ràng.
- Task nên hoàn thành trong một lần triển khai nhỏ hoặc một chuỗi commit logic.
- Không trộn nhiều concern vào một task nếu có thể tách ra.
- Task phải độc lập ở mức đủ để kiểm thử hoặc review riêng.

## 3. Task Template
### Task ID
- Ví dụ: `Task 001`

### Title
- Một câu ngắn mô tả đúng đối tượng cần xây.

### Goal
- Task phải đạt điều gì.

### Requirements
- Danh sách yêu cầu kỹ thuật bắt buộc.

### Input / Output
- Input: context, spec, dependency, hoặc file hiện có.
- Output: code, test, diagram, docs, hoặc contract.

### Constraints
- Không được phá contract hiện có.
- Không thêm scope ngoài task.
- Ưu tiên nhỏ, rõ, kiểm thử được.

### Acceptance Criteria
- Điều kiện để coi task hoàn thành.

## 4. Recommended Task Granularity
- 1 task = 1 interface hoặc 1 behavior nhỏ.
- Nếu interface lớn, tách thành task cho contract, implementation, và test.
- Nếu có nhiều module phụ thuộc, ưu tiên task tạo contract trước.

## 5. Example Task Format
```text
Task 001
Title: Thiết kế interface BaseTool
Yêu cầu:
- abstract class
- metadata
- schema
- async execute()
- validation
- error handling
Output:
- Python
- Unit Test
- Sequence Diagram
```

## 6. Starter Task Backlog
### Task 001 — Thiết kế interface BaseTool
### Scope
- abstract class
- metadata
- schema
- async execute()
- validation
- error handling

### Output
- Python
- Unit Test
- Sequence Diagram

### Acceptance Criteria
- Có BaseTool contract rõ ràng.
- Metadata và schema được typed.
- execute là async và có error handling.
- Có unit test mô tả hành vi contract.

### Task 002 — Thiết kế Tool Registry
### Scope
- register()
- unregister()
- discover()
- dependency injection
- plugin loading
- thread-safe

### Output
- Python
- Unit Test
- Interaction Diagram

### Acceptance Criteria
- Có registry API rõ ràng.
- Có thể load plugin và resolve tool.
- Có bảo vệ thread-safety ở mức contract hoặc implementation.

### Task 003 — Thiết kế Context Model
### Scope
- request context
- task context
- policy context
- memory context
- trace context

### Output
- Python
- Unit Test
- Data Model Diagram

### Acceptance Criteria
- Context object có cấu trúc rõ và truyền được qua pipeline.

### Task 004 — Thiết kế Event Bus
### Scope
- publish()
- subscribe()
- unsubscribe()
- typed events
- lifecycle events

### Output
- Python
- Unit Test
- Event Flow Diagram

### Acceptance Criteria
- Event bus hỗ trợ publish/subscribe.
- Có event type chuẩn cho lifecycle.

### Task 005 — Thiết kế Route Decision Model
### Scope
- primary target
- alternates
- confidence
- reasons
- fallback

### Output
- Python
- Unit Test
- Sequence Diagram

### Acceptance Criteria
- Route decision có cấu trúc ổn định và giải thích được.

## 7. Task Execution Guidance
- AI nên làm theo thứ tự: contract -> tests -> implementation -> diagrams.
- Nếu task đụng tới public interface, luôn viết spec hoặc test trước.
- Nếu task có concurrency hoặc safety concern, viết acceptance criteria rõ hơn bình thường.

## 8. Mapping From Epic To Tasks
- Epic 1: Context Model, Event Bus, Config Loader, Task State, DI container.
- Epic 2: Intent Detection, Rule Router, Semantic Router, LLM Router, Fallback Logic.
- Epic 3: BaseTool, Tool Registry, Permission Gate, MCP Client, Tool Sandbox.
- Epic 4: BaseAgent, Agent Registry, Agent Lifecycle, Agent Context Injection.
- Epic 5: Sequential Executor, Parallel Executor, DAG Builder, Retry Engine.
- Epic 6: Session Memory, Long-term Memory, Vector Store, Compaction.
- Epic 7: Logging Sink, Metrics Sink, Trace Propagation, Audit Events.

## 9. Completion Rule
Một task chỉ được coi là hoàn thành khi:
- contract rõ,
- output artifact đã có,
- test hoặc validation đã được xác nhận,
- không tạo breaking change ngoài phạm vi task.

## 10. Automation Layer
Khi task đã được chuẩn hóa đủ nhỏ, hệ thống có thể giao nó cho pipeline nhiều agent. Contract cho lớp này được mô tả trong [automation.md](automation.md).
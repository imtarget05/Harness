# Architecture Spec

## 1. Vision
Harness là một framework điều phối agent theo hướng mô-đun, cho phép người dùng mô tả một nhiệm vụ ở mức cao và để hệ thống tự:
- hiểu ý định,
- chọn chiến lược thực thi,
- nạp plugin phù hợp,
- quản lý bộ nhớ,
- kiểm soát chất lượng và an toàn,
- trả kết quả có thể kiểm chứng.

Mục tiêu cốt lõi:
- Mở rộng được theo plugin thay vì sửa lõi.
- Tách bạch rõ orchestration, routing, memory, execution và response.
- Dễ kiểm thử từng module một cách độc lập.
- Đủ linh hoạt để chạy như framework nhúng vào app khác hoặc như runtime độc lập.

## 2. Design Principles
- Composition over inheritance.
- Every capability is a plugin or service contract.
- Deterministic routing where possible, probabilistic only when cần thiết.
- State is explicit, typed, and observable.
- Tool execution must be sandboxed and permission-aware.
- Memory writes are policy-driven, not automatic.

## 3. High-Level Architecture
Harness gồm 6 lớp chính:

1. Entry Layer
- Nhận request từ CLI, API, UI, hoặc SDK.
- Chuẩn hóa input thành `TaskRequest`.

2. Orchestrator Layer
- Điều phối vòng đời task.
- Gọi intent analysis, routing, planning, execution, validation và response builder.

3. Domain Services
- Intent service
- Router service
- Planner service
- Memory service
- Policy service
- Evaluation service
- Response service

4. Plugin Runtime
- Đăng ký, khám phá, kích hoạt và cô lập plugin.
- Cung cấp chuẩn giao tiếp thống nhất cho tool, connector, model, memory adapter, guardrail, renderer.

5. Infrastructure Adapters
- File system
- Database
- Vector store
- Remote APIs
- MCP servers
- Logging and telemetry sinks

6. Governance Layer
- AuthN/AuthZ
- Policy enforcement
- Audit log
- Rate limit / quota
- Safety gate

## 4. Core Domains
### 4.1 Task
Đơn vị công việc trung tâm. Một task có thể chứa mục tiêu, ràng buộc, dữ liệu đầu vào, môi trường, và yêu cầu đầu ra.

### 4.2 Intent
Mô tả người dùng muốn gì, độ phức tạp, domain, và mức độ rủi ro.

### 4.3 Route
Kết quả của quá trình phân tuyến: agent nào, plugin nào, chiến lược thực thi nào.

### 4.4 Plan
Danh sách bước thực thi có thứ tự, điều kiện, phụ thuộc, và trạng thái.

### 4.5 Memory Item
Đơn vị lưu trữ cho session memory, long-term memory, artifact metadata, hoặc retrieval index.

### 4.6 Plugin
Một capability độc lập có manifest, input/output contract, permission scope, và lifecycle rõ ràng.

### 4.7 Execution Result
Kết quả từng bước và kết quả tổng hợp, bao gồm lỗi, cảnh báo, citation, và trace.

## 5. Runtime Layers and Responsibilities
### 5.1 Orchestrator
- Chịu trách nhiệm vòng đời task.
- Không chứa logic nghiệp vụ chuyên sâu của plugin.
- Gọi các service theo pipeline rõ ràng.

### 5.2 Router
- Chọn agent, plugin, tool, hoặc strategy.
- Có thể dùng rule-based, score-based, hoặc hybrid.
- Phải giải thích được vì sao route được chọn.

### 5.3 Planner
- Chuyển intent thành task graph.
- Tách subtask, xác định dependency, concurrency, and retry policy.

### 5.4 Executor
- Chạy từng node của plan.
- Hỗ trợ sequential, parallel, streaming, retry, timeout, cancellation.

### 5.5 Memory Manager
- Đọc/ghi session memory, long-term memory, and retrieval index.
- Áp dụng policy trước khi persist.

### 5.6 Guardrail
- Kiểm tra policy, safety, permission, and output constraints.
- Có thể chặn, sửa, hoặc yêu cầu replanning.

### 5.7 Response Builder
- Tổng hợp kết quả cuối.
- Trích nguồn, định dạng đầu ra, và tối ưu khả năng đọc cho người dùng.

## 6. Non-Functional Requirements
- Observability: trace, log, metric cho mọi bước.
- Reliability: retry, fallback, idempotency where needed.
- Security: least privilege, scoped permissions, audit trail.
- Testability: mockable interfaces and deterministic fixtures.
- Extensibility: plugin-first architecture.
- Portability: can run embedded or as standalone runtime.

## 7. Coding Standards
- Ưu tiên pure functions cho logic quyết định, side effects chỉ ở adapter layer.
- Interface phải typed và versioned.
- Tên module, class, function theo một chuẩn thống nhất, tránh viết tắt mơ hồ.
- Mọi hành vi routing, policy, memory write phải có trace hoặc reason code.
- Không hardcode provider/tool names trong lõi; dùng registry hoặc manifest.
- Mọi lỗi public phải có mã lỗi ổn định và ngữ nghĩa rõ ràng.
- Mỗi module phải có contract test tối thiểu.
- Không để UI/CLI gọi trực tiếp vào tool backend; phải đi qua orchestration boundary.

## 8. Implementation Rule
Giai đoạn hiện thực hóa phải đi theo thứ tự:
1. Define contracts.
2. Build minimal runtime.
3. Add plugin registry.
4. Add router and planner.
5. Add memory and policy.
6. Add observability and guardrails.
7. Add domain-specific plugins.

## 9. Delivery Planning
Giai đoạn 2 nên được quản lý như một backlog epics tách biệt khỏi kiến trúc lõi. Xem [epics.md](epics.md) để có danh sách epic, phạm vi, phụ thuộc và thứ tự ưu tiên triển khai.

## 10. Automation Planning
Giai đoạn 4 chuyển từ task nhỏ sang mô hình nhiều agent phối hợp để tự động hóa vòng đời phát triển. Xem [automation.md](automation.md) để có contract cho planner, task generator, coding agent, review agent, testing agent, documentation agent và merge gate.

## 11. Self-Hosting Planning
Giai đoạn 5 dùng chính Harness để xây, kiểm thử, đánh giá, tài liệu hóa và triển khai Harness. Xem [self-hosting.md](self-hosting.md) để có pipeline end-to-end từ Requirement đến Deploy.


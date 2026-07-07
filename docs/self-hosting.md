# Self-Hosting Spec

## 1. Purpose
Tài liệu này mô tả giai đoạn 5: dùng Harness để xây dựng Harness. Mục tiêu là để hệ thống nhận requirement, tự phân tích, chia kiến trúc, tách task, sinh code, kiểm thử, đánh giá, cập nhật tài liệu và sẵn sàng deploy theo một chu trình có kiểm soát.

## 2. End-to-End Pipeline
```text
Requirement -> Planner -> Architecture -> Task Breakdown -> Code Generation -> Testing -> Evaluation -> Documentation -> Deploy
```

Ý nghĩa của từng bước:
- Requirement: mô tả mục tiêu, ràng buộc, và tiêu chí chấp nhận.
- Planner: xác định phạm vi, ưu tiên, rủi ro, và thứ tự thực thi.
- Architecture: chuyển mục tiêu thành kiến trúc, module boundaries, và contract.
- Task Breakdown: chia kiến trúc thành task nhỏ, rõ, và có thể giao cho AI.
- Code Generation: sinh implementation theo task packet.
- Testing: xác minh behavior bằng test hoặc validation.
- Evaluation: đo chất lượng, độ an toàn, và mức đạt tiêu chí.
- Documentation: cập nhật spec, usage, và decision records.
- Deploy: phát hành phiên bản đã qua gate.

## 3. Core Principles
- Requirement luôn là nguồn sự thật đầu tiên.
- Kiến trúc phải đi trước code.
- Task phải nhỏ đủ để review và test độc lập.
- Code chỉ được sinh sau khi contract và scope rõ.
- Evaluation là gate bắt buộc, không phải bước tùy chọn.
- Deploy chỉ xảy ra khi tất cả gate trước đó đạt.

## 4. Role Contracts
### 4.1 Planner
Trách nhiệm:
- phân tích requirement,
- xác định mục tiêu,
- phân loại rủi ro,
- đề xuất roadmap,
- chọn chiến lược triển khai.

Output:
- plan
- risks
- milestones

### 4.2 Architecture Builder
Trách nhiệm:
- chuyển plan thành kiến trúc,
- xác định module boundaries,
- xác định interface và dependency,
- ghi các decision quan trọng.

Output:
- architecture spec
- domain model
- interface contract

### 4.3 Task Breakdown Agent
Trách nhiệm:
- chia kiến trúc thành task nhỏ,
- đảm bảo mỗi task có input, goal, output, acceptance criteria,
- loại bỏ scope creep.

Output:
- task packets

### 4.4 Code Generation Agent
Trách nhiệm:
- hiện thực task packets,
- giữ đúng contract,
- tạo code và test tối thiểu,
- không mở rộng ngoài phạm vi.

Output:
- code diff
- tests

### 4.5 Testing Agent
Trách nhiệm:
- chạy test,
- xác nhận acceptance criteria,
- báo cáo fail rõ ràng,
- chỉ ra flaky or missing coverage nếu có.

Output:
- test report
- validation status

### 4.6 Evaluation Agent
Trách nhiệm:
- đánh giá chất lượng kết quả,
- so sánh với requirement và architecture,
- phát hiện regression hoặc risk còn lại,
- quyết định đạt/chưa đạt ở mức hệ thống.

Output:
- evaluation report
- gate decision

### 4.7 Documentation Agent
Trách nhiệm:
- cập nhật docs,
- ghi lại design decisions,
- đồng bộ hóa public contract và usage,
- giữ cho người dùng và AI khác đọc được trạng thái hệ thống.

Output:
- doc diff
- release notes

### 4.8 Deploy Agent
Trách nhiệm:
- chuẩn bị release artifact,
- kiểm tra deploy readiness,
- phát hành theo policy,
- ghi nhận version và trace cho rollback.

Output:
- deployment artifact
- rollout status

## 5. Pipeline Gates
### Gate 1: Requirement Gate
- requirement phải rõ, đo được, và không mâu thuẫn.

### Gate 2: Architecture Gate
- kiến trúc phải có boundary, contract, và dependency rõ.

### Gate 3: Task Gate
- task phải nhỏ, độc lập, và có acceptance criteria.

### Gate 4: Code Gate
- implementation đúng scope và không phá contract.

### Gate 5: Testing Gate
- test hoặc validation đạt yêu cầu.

### Gate 6: Evaluation Gate
- chất lượng và rủi ro nằm trong ngưỡng chấp nhận.

### Gate 7: Documentation Gate
- tài liệu đã được cập nhật và không lệch thực thi.

### Gate 8: Deploy Gate
- chỉ deploy khi toàn bộ gate trước đạt.

## 6. State Model
### RequirementState
- source
- priority
- constraints
- acceptance criteria

### ArchitectureState
- modules
- interfaces
- dependencies
- decisions

### TaskState
- task packets
- owner
- status
- risk

### BuildState
- generated code
- test status
- evaluation status
- docs status

### ReleaseState
- version
- rollout plan
- rollback plan
- deploy status

## 7. Feedback Loops
- Nếu Testing thất bại, quay lại Code Generation.
- Nếu Evaluation thất bại, quay lại Planner hoặc Architecture tùy nguyên nhân.
- Nếu docs lệch implementation, quay lại Documentation Agent.
- Nếu Deploy không đạt readiness, giữ ở trạng thái pending và không phát hành.

## 8. Control Flow
1. Requirement được nạp vào Planner.
2. Planner sinh roadmap và risk notes.
3. Architecture Builder tạo kiến trúc và contract.
4. Task Breakdown Agent chia task nhỏ.
5. Code Generation Agent sinh code và test.
6. Testing Agent xác thực.
7. Evaluation Agent chấm chất lượng và rủi ro.
8. Documentation Agent cập nhật tài liệu.
9. Deploy Agent phát hành nếu mọi gate đều đạt.

## 9. Operational Rules
- Không cho phép skip Architecture nếu requirement còn mơ hồ.
- Không cho phép skip Task Breakdown nếu task lớn hơn mức review được.
- Không cho phép merge hoặc deploy khi Evaluation chưa đạt.
- Mọi chuyển trạng thái phải có trace.
- Mọi artifact phải có version hoặc commit reference.

## 10. Success Criteria
- Harness có thể dùng chính các contract của mình để sinh và phát hành chính nó.
- Một requirement mới có thể đi từ mô tả đến deploy mà vẫn giữ được audit trail.
- Người vận hành có thể dừng bất kỳ gate nào khi risk vượt ngưỡng.

## 11. Recommended Implementation Order
1. Requirement ingestion
2. Planner
3. Architecture Builder
4. Task Breakdown Agent
5. Code Generation Agent
6. Testing Agent
7. Evaluation Agent
8. Documentation Agent
9. Deploy Agent

## 12. Task Backlog
Giai đoạn 5 được bẻ tiếp thành backlog task nhỏ theo từng agent và từng gate để AI có thể xử lý từng lát cắt riêng. Xem [self-hosting-tasks.md](self-hosting-tasks.md).

## 13. Prompt Pack
Để đưa các task này vào workflow điều phối, xem bộ prompt-ready tại [prompt-pack/README.md](prompt-pack/README.md). File canonical machine-readable là [prompt-pack/prompt-pack.yaml](prompt-pack/prompt-pack.yaml).
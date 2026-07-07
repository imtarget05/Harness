# Automation Spec

## 1. Purpose
Tài liệu này mô tả giai đoạn 4: tự động hóa phát triển bằng nhiều agent phối hợp. Mục tiêu là biến backlog task thành một dây chuyền có kiểm soát, nơi mỗi agent nhận đúng input, tạo đúng artifact, và chuyển tiếp qua gate rõ ràng.

## 2. Core Idea
Pipeline mục tiêu:

```text
Project -> Planner Agent -> Task Generator -> Coding Agent -> Review Agent -> Testing Agent -> Documentation Agent -> Merge
```

Ý nghĩa:
- Project: nguồn ngữ cảnh, yêu cầu, state, và constraints của repo.
- Planner Agent: phân tích mục tiêu cấp cao thành roadmap và thứ tự thực thi.
- Task Generator: biến roadmap thành task nhỏ có scope rõ.
- Coding Agent: hiện thực task được giao.
- Review Agent: kiểm tra correctness, scope creep, style, và risk.
- Testing Agent: xác nhận hành vi bằng test hoặc validation.
- Documentation Agent: cập nhật spec, changelog, hoặc docs kỹ thuật.
- Merge: chỉ thực hiện khi mọi gate đã đạt.

## 3. Design Principles
- Mỗi agent có vai trò hẹp, không ôm toàn bộ vòng đời.
- Handoff giữa các agent phải qua artifact, không qua suy đoán.
- Mọi quyết định quan trọng phải có reason code hoặc trace.
- Merge chỉ là hệ quả của đủ điều kiện, không phải hành động mặc định.
- Nếu chất lượng không đạt, hệ thống phải quay lại bước trước đúng ngữ cảnh.

## 4. Automation Domains
### 4.1 Project Context
Một đối tượng chứa:
- repo state
- docs state
- task backlog
- dependencies
- constraints
- coding standards
- current branch or workspace metadata

### 4.2 Plan
Roadmap của automation, gồm epics, tasks, priorities, gates, và rollout strategy.

### 4.3 Task Packet
Đơn vị giao việc giữa các agent, gồm:
- task id
- goal
- scope
- inputs
- outputs
- acceptance criteria
- risk level
- required checks

### 4.4 Artifact Bundle
Tập hợp đầu ra chuẩn hóa của một task:
- code diff
- tests
- docs
- diagrams
- review notes
- validation results

### 4.5 Merge Decision
Kết quả cuối cùng của automation gate: approve, hold, or reject.

## 5. Agent Roles
### 5.1 Planner Agent
Trách nhiệm:
- đọc project context,
- xác định mục tiêu,
- chia theo epics và dependencies,
- ưu tiên task có giá trị cao,
- tạo execution order.

Output:
- roadmap
- dependency graph
- risk notes

### 5.2 Task Generator
Trách nhiệm:
- chuyển roadmap thành task nhỏ,
- xác định title, goal, requirements, output, constraints,
- gắn acceptance criteria,
- tránh task quá lớn.

Output:
- task packets

### 5.3 Coding Agent
Trách nhiệm:
- hiện thực task đúng phạm vi,
- giữ style của repo,
- không mở rộng scope ngoài packet,
- tạo code và test tối thiểu.

Output:
- implementation diff
- test updates

### 5.4 Review Agent
Trách nhiệm:
- kiểm tra logic, contract, regressions, và scope creep,
- xác định issue theo severity,
- đề xuất sửa nhỏ nhất có thể.

Output:
- review findings
- approve / request changes

### 5.5 Testing Agent
Trách nhiệm:
- chạy hoặc mô tả validation phù hợp,
- xác nhận behavior theo acceptance criteria,
- ghi nhận fail cases và flakiness.

Output:
- test results
- validation summary

### 5.6 Documentation Agent
Trách nhiệm:
- cập nhật spec liên quan,
- ghi nhận decisions,
- đồng bộ docs với implementation,
- đảm bảo người đọc hiểu thay đổi.

Output:
- doc diff
- release notes

### 5.7 Merge Gate
Trách nhiệm:
- chỉ cho phép merge khi tất cả gate đạt,
- chặn nếu còn risk chưa xử lý,
- giữ audit trail cho quyết định.

Output:
- merge approve / block

## 6. Handoff Contract
Mỗi handoff giữa agents phải có tối thiểu:
- input artifact reference
- expected output format
- acceptance criteria
- owner agent
- fallback agent
- risk flags

## 7. Control Flow
1. Planner Agent đọc project context.
2. Task Generator tạo task packets.
3. Coding Agent implement task.
4. Review Agent phản biện kết quả.
5. Testing Agent xác nhận behavior.
6. Documentation Agent cập nhật docs.
7. Merge Gate quyết định merge hay không.

## 8. Failure Modes
- Task quá lớn: quay lại Task Generator để tách nhỏ.
- Coding sai scope: Review Agent request changes.
- Test không đạt: Testing Agent gửi fail summary cho Coding Agent.
- Docs lệch implementation: Documentation Agent hoặc Review Agent yêu cầu đồng bộ lại.
- Merge thiếu gate: Merge Gate block.

## 9. Quality Gates
### Gate 1: Scope Gate
- task phải hẹp và rõ.

### Gate 2: Contract Gate
- input/output contract không mơ hồ.

### Gate 3: Code Gate
- implementation đúng scope và style.

### Gate 4: Review Gate
- không có issue severity cao chưa xử lý.

### Gate 5: Test Gate
- validation đạt acceptance criteria.

### Gate 6: Docs Gate
- tài liệu liên quan được cập nhật.

### Gate 7: Merge Gate
- tất cả gate trước đều đạt.

## 10. Automation Data Model
### ProjectState
- repo snapshot
- active branch
- docs snapshot
- task backlog
- open risks

### TaskPacket
- id
- title
- goal
- scope
- requirements
- outputs
- dependencies
- acceptance criteria

### AgentResult
- status
- artifact references
- notes
- warnings
- confidence

### GateDecision
- allow
- block
- reason codes
- remediation

## 11. Recommended Operating Mode
- Planner Agent chạy trước khi có task mới.
- Task Generator chỉ tạo task khi context đủ rõ.
- Coding Agent chỉ nhận task packet đã qua scope gate.
- Review và Testing phải là gate bắt buộc, không tùy chọn.
- Documentation Agent chạy sau khi behavior đã ổn định.

## 12. Implementation Notes
- Nếu repo nhỏ, có thể gộp Review Agent và Testing Agent ở mức đầu tiên, nhưng contract vẫn phải tách.
- Nếu repo lớn, nên dùng queue hoặc state machine cho handoff.
- Mọi agent nên hoạt động trên artifact thay vì suy luận từ hội thoại trần.

## 13. Self-Hosting Bridge
Khi automation đã ổn định, pipeline này sẽ trở thành một trong các primitive của Harness để tự vận hành chính nó. Contract cho vòng lặp đó được mô tả trong [self-hosting.md](self-hosting.md).
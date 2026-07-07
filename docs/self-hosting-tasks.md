# Self-Hosting Task Backlog

## 1. Purpose
Tài liệu này bẻ giai đoạn 5 thành các task nhỏ, có thể giao cho AI theo từng agent và từng gate. Mục tiêu là mỗi task chỉ bao phủ một phần rất hẹp của pipeline self-hosting.

## 2. Task Design Rules
- Mỗi task phải gắn với đúng một agent chính hoặc một gate chính.
- Task phải có output rõ ràng: spec, code, test, diagram, validation, hoặc docs.
- Không gộp planning, implementation, test, và deploy vào cùng một task nếu có thể tránh.
- Task đầu ra cho AI phải có acceptance criteria cụ thể.
- Task lớn hơn mức review được phải được tách tiếp trước khi thực thi.

## 3. Backlog by Agent
### 3.1 Planner Agent
#### Task SH-001 — Thiết kế Requirement Ingestion
- Goal: chuẩn hóa requirement đầu vào thành một cấu trúc có thể xử lý bởi planner.
- Requirements:
  - parse requirement text
  - identify goal
  - identify constraints
  - identify acceptance criteria
  - detect ambiguity
- Output:
  - Python
  - Unit Test
  - Sequence Diagram
- Acceptance Criteria:
  - Requirement được chuyển thành state typed.
  - Ambiguity được đánh dấu rõ.

#### Task SH-002 — Thiết kế Planning Output Model
- Goal: định nghĩa model cho roadmap, milestone, risk, và priority.
- Requirements:
  - plan schema
  - milestone model
  - risk model
  - priority model
  - output versioning
- Output:
  - Python
  - Unit Test
  - Data Model Diagram
- Acceptance Criteria:
  - Planner có contract output ổn định.

### 3.2 Architecture Builder
#### Task SH-003 — Thiết kế Architecture State Model
- Goal: mô tả state kiến trúc từ plan sang boundary, module, và interface.
- Requirements:
  - modules
  - dependencies
  - interfaces
  - decisions
  - non-functional constraints
- Output:
  - Python
  - Unit Test
  - Architecture Diagram
- Acceptance Criteria:
  - Architecture state có thể serialize và review độc lập.

#### Task SH-004 — Thiết kế Contract Registry cho Architecture
- Goal: lưu các contract module và interface một cách versioned.
- Requirements:
  - register contract
  - resolve contract
  - version compatibility
  - dependency mapping
  - conflict detection
- Output:
  - Python
  - Unit Test
  - Interaction Diagram
- Acceptance Criteria:
  - Có thể tra contract theo module và version.

### 3.3 Task Breakdown Agent
#### Task SH-005 — Thiết kế Task Packet Schema
- Goal: chuẩn hóa task packet từ architecture.
- Requirements:
  - task id
  - title
  - goal
  - scope
  - requirements
  - outputs
  - acceptance criteria
  - dependencies
  - risk level
- Output:
  - Python
  - Unit Test
  - Data Model Diagram
- Acceptance Criteria:
  - Task packet đủ thông tin để giao cho coding agent.

#### Task SH-006 — Thiết kế Task Splitting Logic
- Goal: chia kiến trúc hoặc plan lớn thành task nhỏ.
- Requirements:
  - split by module
  - split by interface
  - split by gate
  - detect oversized task
  - preserve dependency order
- Output:
  - Python
  - Unit Test
  - Flow Diagram
- Acceptance Criteria:
  - Task lớn được tách thành các task độc lập hơn.

### 3.4 Code Generation Agent
#### Task SH-007 — Thiết kế Code Generation Input Contract
- Goal: định nghĩa input contract cho code generation agent.
- Requirements:
  - task packet input
  - repo context input
  - dependency input
  - style guide input
  - output expectations
- Output:
  - Python
  - Unit Test
  - Sequence Diagram
- Acceptance Criteria:
  - Code generation chỉ nhận dữ liệu đã chuẩn hóa.

#### Task SH-008 — Thiết kế Diff Output Model
- Goal: chuẩn hóa output của code generation thành diff artifact.
- Requirements:
  - code diff
  - test diff
  - file references
  - confidence notes
  - warnings
- Output:
  - Python
  - Unit Test
  - Data Model Diagram
- Acceptance Criteria:
  - Kết quả sinh code có thể review và apply rõ ràng.

### 3.5 Testing Agent
#### Task SH-009 — Thiết kế Test Plan Model
- Goal: chuẩn hóa test plan cho từng task.
- Requirements:
  - test scope
  - test type
  - expected result
  - failure cases
  - environment notes
- Output:
  - Python
  - Unit Test
  - Test Plan Diagram
- Acceptance Criteria:
  - Mỗi task có test plan độc lập.

#### Task SH-010 — Thiết kế Validation Result Model
- Goal: chuẩn hóa kết quả validation và fail summary.
- Requirements:
  - pass/fail status
  - failed checks
  - flaky signal
  - coverage note
  - remediation hint
- Output:
  - Python
  - Unit Test
  - Result Diagram
- Acceptance Criteria:
  - Testing agent trả về kết quả có thể dùng trực tiếp bởi evaluation.

### 3.6 Evaluation Agent
#### Task SH-011 — Thiết kế Evaluation Score Model
- Goal: định nghĩa cách đánh giá chất lượng trên nhiều tiêu chí.
- Requirements:
  - correctness score
  - safety score
  - completeness score
  - maintainability score
  - risk score
- Output:
  - Python
  - Unit Test
  - Scorecard Diagram
- Acceptance Criteria:
  - Evaluation report có điểm và lý do đi kèm.

#### Task SH-012 — Thiết kế Gate Decision Model
- Goal: chuẩn hóa quyết định approve / hold / reject.
- Requirements:
  - allow
  - block
  - reason codes
  - remediation
  - next action
- Output:
  - Python
  - Unit Test
  - Decision Flow Diagram
- Acceptance Criteria:
  - Gate decision nhất quán và truy vết được.

### 3.7 Documentation Agent
#### Task SH-013 — Thiết kế Doc Diff Model
- Goal: chuẩn hóa phần thay đổi tài liệu cho mỗi task.
- Requirements:
  - affected docs
  - summary
  - decisions
  - examples
  - compatibility notes
- Output:
  - Markdown
  - Unit Test
  - Documentation Flow Diagram
- Acceptance Criteria:
  - Docs diff đủ để cập nhật spec mà không lệch implementation.

#### Task SH-014 — Thiết kế Release Notes Template
- Goal: tạo template ghi nhận thay đổi cho một lần phát hành.
- Requirements:
  - highlights
  - breaking changes
  - migration notes
  - validation summary
  - known limitations
- Output:
  - Markdown
  - Example
  - Release Notes Diagram
- Acceptance Criteria:
  - Release notes dùng được cho review và deploy.

### 3.8 Deploy Agent
#### Task SH-015 — Thiết kế Release Artifact Model
- Goal: định nghĩa artifact đầu ra để deploy.
- Requirements:
  - version
  - build reference
  - test status
  - evaluation status
  - docs status
  - rollback reference
- Output:
  - Python
  - Unit Test
  - Release Diagram
- Acceptance Criteria:
  - Deploy chỉ nhận artifact đã qua gate.

#### Task SH-016 — Thiết kế Rollout Decision Model
- Goal: chuẩn hóa quyết định rollout, hold, hoặc rollback.
- Requirements:
  - approval state
  - rollout plan
  - risk thresholds
  - rollback trigger
  - audit trail
- Output:
  - Python
  - Unit Test
  - Decision Diagram
- Acceptance Criteria:
  - Deploy agent có thể quyết định an toàn và có lý do.

## 4. Backlog by Gate
### Gate 1 — Requirement Gate
#### Task SH-G01 — Requirement Clarity Check
- Goal: xác định requirement có đủ rõ để vào planner hay không.
- Requirements:
  - ambiguity detection
  - missing criteria detection
  - conflict detection
- Output:
  - Python
  - Unit Test
  - Gate Flow Diagram
- Acceptance Criteria:
  - Requirement không rõ bị chặn trước khi planning.

### Gate 2 — Architecture Gate
#### Task SH-G02 — Boundary Validation Check
- Goal: xác minh module boundaries và interfaces hợp lệ.
- Requirements:
  - boundary presence
  - interface presence
  - dependency sanity
  - NFR mapping
- Output:
  - Python
  - Unit Test
  - Validation Diagram
- Acceptance Criteria:
  - Architecture thiếu boundary hoặc interface bị block.

### Gate 3 — Task Gate
#### Task SH-G03 — Task Size Check
- Goal: phát hiện task quá lớn hoặc scope creep.
- Requirements:
  - size estimation
  - dependency count
  - scope detection
  - split recommendation
- Output:
  - Python
  - Unit Test
  - Split Diagram
- Acceptance Criteria:
  - Task quá lớn phải quay lại task breakdown.

### Gate 4 — Code Gate
#### Task SH-G04 — Code Scope Check
- Goal: xác minh code chỉ thay đổi trong phạm vi task packet.
- Requirements:
  - file diff inspection
  - contract preservation
  - forbidden change detection
- Output:
  - Python
  - Unit Test
  - Review Diagram
- Acceptance Criteria:
  - Scope creep bị phát hiện trước review cuối.

### Gate 5 — Testing Gate
#### Task SH-G05 — Test Coverage Check
- Goal: xác minh task có test hoặc validation tương ứng.
- Requirements:
  - test presence
  - expected behavior coverage
  - failure case coverage
  - flaky signal
- Output:
  - Python
  - Unit Test
  - Coverage Diagram
- Acceptance Criteria:
  - Task không có test cần thiết bị chặn.

### Gate 6 — Evaluation Gate
#### Task SH-G06 — Quality Score Check
- Goal: đánh giá kết quả theo scorecard.
- Requirements:
  - correctness threshold
  - safety threshold
  - completeness threshold
  - risk threshold
- Output:
  - Python
  - Unit Test
  - Scorecard Diagram
- Acceptance Criteria:
  - Kết quả dưới ngưỡng bị hold hoặc reject.

### Gate 7 — Documentation Gate
#### Task SH-G07 — Docs Sync Check
- Goal: xác minh docs đã được cập nhật tương ứng với code và quyết định.
- Requirements:
  - doc diff presence
  - public contract sync
  - examples sync
  - release note presence
- Output:
  - Markdown
  - Unit Test
  - Docs Diff Diagram
- Acceptance Criteria:
  - Docs lệch với implementation bị chặn.

### Gate 8 — Deploy Gate
#### Task SH-G08 — Deploy Readiness Check
- Goal: xác minh artifact đủ điều kiện deploy.
- Requirements:
  - version present
  - test passed
  - evaluation passed
  - docs updated
  - rollback plan present
- Output:
  - Python
  - Unit Test
  - Release Diagram
- Acceptance Criteria:
  - Artifact thiếu điều kiện deploy bị block.

## 5. Recommended Task Order
1. SH-G01 Requirement Clarity Check
2. SH-001 Requirement Ingestion
3. SH-002 Planning Output Model
4. SH-G02 Boundary Validation Check
5. SH-003 Architecture State Model
6. SH-004 Contract Registry for Architecture
7. SH-G03 Task Size Check
8. SH-005 Task Packet Schema
9. SH-006 Task Splitting Logic
10. SH-G04 Code Scope Check
11. SH-007 Code Generation Input Contract
12. SH-008 Diff Output Model
13. SH-G05 Test Coverage Check
14. SH-009 Test Plan Model
15. SH-010 Validation Result Model
16. SH-G06 Quality Score Check
17. SH-011 Evaluation Score Model
18. SH-012 Gate Decision Model
19. SH-G07 Docs Sync Check
20. SH-013 Doc Diff Model
21. SH-014 Release Notes Template
22. SH-G08 Deploy Readiness Check
23. SH-015 Release Artifact Model
24. SH-016 Rollout Decision Model

## 6. Completion Rule
- Một task chỉ hoàn thành khi contract rõ, artifact có thể review, và gate tương ứng đã pass.
- Một gate task chỉ hoàn thành khi nó chặn được trường hợp fail và cho phép trường hợp pass đúng ngữ nghĩa.
- Nếu task phụ thuộc task trước, output phải tham chiếu rõ artifact đầu vào.

## 7. Execution Checklist
### 7.1 Priority Order
1. [ ] SH-G01 Requirement Clarity Check
2. [ ] SH-001 Requirement Ingestion
3. [ ] SH-002 Planning Output Model
4. [ ] SH-G02 Boundary Validation Check
5. [ ] SH-003 Architecture State Model
6. [ ] SH-004 Contract Registry cho Architecture
7. [ ] SH-G03 Task Size Check
8. [ ] SH-005 Task Packet Schema
9. [ ] SH-006 Task Splitting Logic
10. [ ] SH-G04 Code Scope Check
11. [ ] SH-007 Code Generation Input Contract
12. [ ] SH-008 Diff Output Model
13. [ ] SH-G05 Test Coverage Check
14. [ ] SH-009 Test Plan Model
15. [ ] SH-010 Validation Result Model
16. [ ] SH-G06 Quality Score Check
17. [ ] SH-011 Evaluation Score Model
18. [ ] SH-012 Gate Decision Model
19. [ ] SH-G07 Docs Sync Check
20. [ ] SH-013 Doc Diff Model
21. [ ] SH-014 Release Notes Template
22. [ ] SH-G08 Deploy Readiness Check
23. [ ] SH-015 Release Artifact Model
24. [ ] SH-016 Rollout Decision Model

### 7.2 Execution Phases
- Phase A: Requirement và Planner foundation.
- Phase B: Architecture and contract foundation.
- Phase C: Task splitting and packet normalization.
- Phase D: Code generation and diff formatting.
- Phase E: Testing and validation standardization.
- Phase F: Evaluation and gate decisions.
- Phase G: Documentation and release notes.
- Phase H: Deploy readiness and rollout control.

### 7.3 Run Rules
- Chỉ làm task sau khi task trước đã có artifact hoặc gate output rõ.
- Nếu task bị mở rộng scope, quay lại task breakdown trước khi code tiếp.
- Mỗi task hoàn thành phải tạo được một artifact có thể tham chiếu ở task sau.

## 8. Prompt Templates
### 8.1 Base Prompt Template
```text
Bạn là {AGENT_NAME} trong Harness self-hosting pipeline.

Nhiệm vụ:
{TASK_TITLE}

Mục tiêu:
{GOAL}

Input:
{INPUTS}

Yêu cầu bắt buộc:
{REQUIREMENTS}

Ràng buộc:
{CONSTRAINTS}

Output cần tạo:
{OUTPUTS}

Tiêu chí hoàn thành:
{ACCEPTANCE_CRITERIA}

Quy tắc làm việc:
- Chỉ xử lý đúng phạm vi task.
- Không mở rộng sang module khác nếu không được yêu cầu.
- Ưu tiên contract trước, implementation sau.
- Nếu thiếu dữ kiện quan trọng, nêu rõ giả định tối thiểu thay vì tự suy diễn.
```

### 8.2 Per-Task Prompt Templates
#### SH-G01 — Requirement Clarity Check
```text
Bạn là Requirement Gate Agent.
Hãy kiểm tra requirement sau để quyết định có đủ rõ để vào planner hay không.

Requirement input:
{REQUIREMENT_TEXT}

Nhiệm vụ:
- phát hiện ambiguity
- phát hiện missing acceptance criteria
- phát hiện conflict
- kết luận pass hoặc block

Output:
- Python
- Unit Test
- Gate Flow Diagram

Tiêu chí hoàn thành:
- Requirement không rõ phải bị block trước planning.
```

#### SH-001 — Requirement Ingestion
```text
Bạn là Planner Agent.
Hãy thiết kế requirement ingestion để biến requirement text thành state typed cho planner.

Input:
{REQUIREMENT_TEXT}

Nhiệm vụ:
- parse requirement text
- identify goal
- identify constraints
- identify acceptance criteria
- detect ambiguity

Output:
- Python
- Unit Test
- Sequence Diagram

Tiêu chí hoàn thành:
- Requirement được chuẩn hóa thành state typed và ambiguity được đánh dấu rõ.
```

#### SH-002 — Planning Output Model
```text
Bạn là Planner Agent.
Hãy định nghĩa output model cho roadmap, milestone, risk, priority và versioning.

Input:
{ARCHITECTURE_AND_REQUIREMENT_CONTEXT}

Nhiệm vụ:
- plan schema
- milestone model
- risk model
- priority model
- output versioning

Output:
- Python
- Unit Test
- Data Model Diagram

Tiêu chí hoàn thành:
- Planner có contract output ổn định.
```

#### SH-G02 — Boundary Validation Check
```text
Bạn là Architecture Gate Agent.
Hãy kiểm tra xem kiến trúc có boundary, interface, dependency sanity và NFR mapping hợp lệ không.

Input:
{ARCHITECTURE_SPEC}

Output:
- Python
- Unit Test
- Validation Diagram

Tiêu chí hoàn thành:
- Thiếu boundary hoặc interface phải bị block.
```

#### SH-003 — Architecture State Model
```text
Bạn là Architecture Builder.
Hãy mô tả state kiến trúc từ plan sang boundary, module, interface và decision.

Input:
{PLAN_OUTPUT}

Nhiệm vụ:
- modules
- dependencies
- interfaces
- decisions
- non-functional constraints

Output:
- Python
- Unit Test
- Architecture Diagram

Tiêu chí hoàn thành:
- Architecture state có thể serialize và review độc lập.
```

#### SH-004 — Contract Registry cho Architecture
```text
Bạn là Architecture Builder.
Hãy thiết kế contract registry versioned để lưu và resolve contract module/interface.

Input:
{ARCHITECTURE_STATE}

Nhiệm vụ:
- register contract
- resolve contract
- version compatibility
- dependency mapping
- conflict detection

Output:
- Python
- Unit Test
- Interaction Diagram

Tiêu chí hoàn thành:
- Có thể tra contract theo module và version.
```

#### SH-G03 — Task Size Check
```text
Bạn là Task Gate Agent.
Hãy phát hiện task quá lớn hoặc scope creep.

Input:
{TASK_PACKETS_OR_PLAN}

Nhiệm vụ:
- size estimation
- dependency count
- scope detection
- split recommendation

Output:
- Python
- Unit Test
- Split Diagram

Tiêu chí hoàn thành:
- Task quá lớn phải quay lại task breakdown.
```

#### SH-005 — Task Packet Schema
```text
Bạn là Task Breakdown Agent.
Hãy chuẩn hóa task packet từ architecture để coding agent có thể nhận trực tiếp.

Input:
{ARCHITECTURE_STATE}

Nhiệm vụ:
- task id
- title
- goal
- scope
- requirements
- outputs
- acceptance criteria
- dependencies
- risk level

Output:
- Python
- Unit Test
- Data Model Diagram

Tiêu chí hoàn thành:
- Task packet đủ thông tin để giao cho coding agent.
```

#### SH-006 — Task Splitting Logic
```text
Bạn là Task Breakdown Agent.
Hãy chia plan hoặc architecture lớn thành task nhỏ, độc lập hơn.

Input:
{PLAN_OR_ARCHITECTURE}

Nhiệm vụ:
- split by module
- split by interface
- split by gate
- detect oversized task
- preserve dependency order

Output:
- Python
- Unit Test
- Flow Diagram

Tiêu chí hoàn thành:
- Task lớn được tách thành các task độc lập hơn.
```

#### SH-G04 — Code Scope Check
```text
Bạn là Code Gate Agent.
Hãy xác minh diff chỉ thay đổi trong phạm vi task packet và không phá contract.

Input:
{CODE_DIFF_AND_TASK_PACKET}

Nhiệm vụ:
- file diff inspection
- contract preservation
- forbidden change detection

Output:
- Python
- Unit Test
- Review Diagram

Tiêu chí hoàn thành:
- Scope creep bị phát hiện trước review cuối.
```

#### SH-007 — Code Generation Input Contract
```text
Bạn là Code Generation Agent.
Hãy định nghĩa input contract để sinh code chỉ từ dữ liệu đã chuẩn hóa.

Input:
{TASK_PACKET}

Nhiệm vụ:
- task packet input
- repo context input
- dependency input
- style guide input
- output expectations

Output:
- Python
- Unit Test
- Sequence Diagram

Tiêu chí hoàn thành:
- Code generation chỉ nhận dữ liệu đã chuẩn hóa.
```

#### SH-008 — Diff Output Model
```text
Bạn là Code Generation Agent.
Hãy chuẩn hóa output của code generation thành diff artifact có thể review.

Input:
{IMPLEMENTATION_RESULT}

Nhiệm vụ:
- code diff
- test diff
- file references
- confidence notes
- warnings

Output:
- Python
- Unit Test
- Data Model Diagram

Tiêu chí hoàn thành:
- Kết quả sinh code có thể review và apply rõ ràng.
```

#### SH-G05 — Test Coverage Check
```text
Bạn là Testing Gate Agent.
Hãy xác minh task có test hoặc validation tương ứng.

Input:
{TASK_PACKET_AND_TESTS}

Nhiệm vụ:
- test presence
- expected behavior coverage
- failure case coverage
- flaky signal

Output:
- Python
- Unit Test
- Coverage Diagram

Tiêu chí hoàn thành:
- Task không có test cần thiết bị chặn.
```

#### SH-009 — Test Plan Model
```text
Bạn là Testing Agent.
Hãy chuẩn hóa test plan cho từng task để sau đó có thể chạy validation nhất quán.

Input:
{TASK_PACKET}

Nhiệm vụ:
- test scope
- test type
- expected result
- failure cases
- environment notes

Output:
- Python
- Unit Test
- Test Plan Diagram

Tiêu chí hoàn thành:
- Mỗi task có test plan độc lập.
```

#### SH-010 — Validation Result Model
```text
Bạn là Testing Agent.
Hãy chuẩn hóa kết quả validation và fail summary cho evaluation.

Input:
{TEST_RUN_OUTPUT}

Nhiệm vụ:
- pass/fail status
- failed checks
- flaky signal
- coverage note
- remediation hint

Output:
- Python
- Unit Test
- Result Diagram

Tiêu chí hoàn thành:
- Kết quả có thể dùng trực tiếp bởi evaluation.
```

#### SH-G06 — Quality Score Check
```text
Bạn là Evaluation Gate Agent.
Hãy đánh giá kết quả theo scorecard và quyết định pass, hold hoặc reject.

Input:
{BUILD_AND_TEST_RESULTS}

Nhiệm vụ:
- correctness threshold
- safety threshold
- completeness threshold
- risk threshold

Output:
- Python
- Unit Test
- Scorecard Diagram

Tiêu chí hoàn thành:
- Kết quả dưới ngưỡng bị hold hoặc reject.
```

#### SH-011 — Evaluation Score Model
```text
Bạn là Evaluation Agent.
Hãy định nghĩa score model đánh giá chất lượng trên nhiều tiêu chí.

Input:
{TEST_AND_CODE_RESULTS}

Nhiệm vụ:
- correctness score
- safety score
- completeness score
- maintainability score
- risk score

Output:
- Python
- Unit Test
- Scorecard Diagram

Tiêu chí hoàn thành:
- Evaluation report có điểm và lý do đi kèm.
```

#### SH-012 — Gate Decision Model
```text
Bạn là Evaluation Agent.
Hãy chuẩn hóa quyết định approve / hold / reject và reason code đi kèm.

Input:
{EVALUATION_REPORT}

Nhiệm vụ:
- allow
- block
- reason codes
- remediation
- next action

Output:
- Python
- Unit Test
- Decision Flow Diagram

Tiêu chí hoàn thành:
- Gate decision nhất quán và truy vết được.
```

#### SH-G07 — Docs Sync Check
```text
Bạn là Documentation Gate Agent.
Hãy xác minh docs đã được cập nhật tương ứng với code và quyết định.

Input:
{CODE_DIFF_AND_DOC_DIFF}

Nhiệm vụ:
- doc diff presence
- public contract sync
- examples sync
- release note presence

Output:
- Markdown
- Unit Test
- Docs Diff Diagram

Tiêu chí hoàn thành:
- Docs lệch với implementation bị chặn.
```

#### SH-013 — Doc Diff Model
```text
Bạn là Documentation Agent.
Hãy chuẩn hóa phần thay đổi tài liệu cho mỗi task.

Input:
{IMPLEMENTATION_SUMMARY}

Nhiệm vụ:
- affected docs
- summary
- decisions
- examples
- compatibility notes

Output:
- Markdown
- Unit Test
- Documentation Flow Diagram

Tiêu chí hoàn thành:
- Docs diff đủ để cập nhật spec mà không lệch implementation.
```

#### SH-014 — Release Notes Template
```text
Bạn là Documentation Agent.
Hãy tạo release notes template ghi nhận thay đổi cho một lần phát hành.

Input:
{VALIDATION_AND_DECISION_CONTEXT}

Nhiệm vụ:
- highlights
- breaking changes
- migration notes
- validation summary
- known limitations

Output:
- Markdown
- Example
- Release Notes Diagram

Tiêu chí hoàn thành:
- Release notes dùng được cho review và deploy.
```

#### SH-G08 — Deploy Readiness Check
```text
Bạn là Deploy Gate Agent.
Hãy xác minh artifact đủ điều kiện deploy.

Input:
{RELEASE_ARTIFACT}

Nhiệm vụ:
- version present
- test passed
- evaluation passed
- docs updated
- rollback plan present

Output:
- Python
- Unit Test
- Release Diagram

Tiêu chí hoàn thành:
- Artifact thiếu điều kiện deploy bị block.
```

#### SH-015 — Release Artifact Model
```text
Bạn là Deploy Agent.
Hãy định nghĩa release artifact đầu ra để deploy.

Input:
{BUILD_RESULTS}

Nhiệm vụ:
- version
- build reference
- test status
- evaluation status
- docs status
- rollback reference

Output:
- Python
- Unit Test
- Release Diagram

Tiêu chí hoàn thành:
- Deploy chỉ nhận artifact đã qua gate.
```

#### SH-016 — Rollout Decision Model
```text
Bạn là Deploy Agent.
Hãy chuẩn hóa quyết định rollout, hold, hoặc rollback.

Input:
{RELEASE_ARTIFACT_AND_RISK_CONTEXT}

Nhiệm vụ:
- approval state
- rollout plan
- risk thresholds
- rollback trigger
- audit trail

Output:
- Python
- Unit Test
- Decision Diagram

Tiêu chí hoàn thành:
- Deploy agent có thể quyết định an toàn và có lý do.
```

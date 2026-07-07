# Memory Spec

## 1. Memory Vision
Memory trong Harness phải có chủ đích, có policy, và có khả năng truy xuất lại. Không phải mọi thông tin đều được lưu.

## 2. Memory Tiers
### 2.1 Session Memory
- Dùng cho ngữ cảnh ngắn hạn của phiên hiện tại.
- TTL ngắn.
- Ưu tiên tốc độ truy xuất.

### 2.2 Long-Term Memory
- Lưu tri thức bền hơn giữa các phiên.
- Chỉ lưu dữ liệu đã qua policy và evaluation.
- Có thể bao gồm embeddings, summaries, facts, preferences.

### 2.3 Artifact Memory
- Lưu link tới file, result, log, citation, hoặc generated asset.
- Không cần copy toàn bộ nội dung nếu đã có canonical source.

### 2.4 Audit Memory
- Lưu dấu vết truy cập, write, approval, redact, and delete.
- Không dùng để suy luận nghiệp vụ.

## 3. Memory Write Policy
Một memory item chỉ được ghi khi:
- có giá trị sử dụng lại,
- không vi phạm quyền riêng tư,
- không chứa secrets trừ khi có vault strategy,
- đã được normal hóa và phân loại,
- đi qua evaluator hoặc policy gate.

## 4. Memory Read Policy
- Chỉ retrieve theo task context và permission.
- Không trả dữ liệu ngoài phạm vi.
- Có thể áp dụng ranking, recency, similarity, and source trust.

## 5. Memory Object Model
Một memory item nên có các trường logic sau:
- id
- scope
- type
- content
- metadata
- source
- confidence
- createdAt
- updatedAt
- ttl
- accessPolicy
- lineage

## 6. Memory Operations
- write
- update
- retrieve
- summarize
- compact
- delete
- expire
- migrate

## 7. Summarization Rules
- Tóm tắt phải giữ ý nghĩa, không thêm suy đoán mới.
- Phải retain source lineage khi có thể.
- Những dữ liệu mơ hồ nên được gắn confidence thấp.

## 8. Retrieval Strategy
- Exact match
- Semantic search
- Recency bias
- Source trust weighting
- Task relevance scoring

## 9. Safety Rules
- Không persist secrets, tokens, passwords trừ khi explicit secure channel.
- PII cần phân loại và redaction.
- User-requested deletion phải được tôn trọng trong phạm vi hệ thống.

## 10. Memory and Execution
- Executor chỉ đề xuất memory candidates.
- Memory writer là bước quyết định cuối cùng.
- Mỗi write phải có reason code và provenance.

# Router Spec

## 1. Purpose
Router quyết định task sẽ đi qua agent nào, plugin nào, model nào, hoặc strategy nào. Router phải nhanh, giải thích được, và có khả năng fallback.

## 2. Routing Inputs
- Intent summary
- Entity extraction
- Complexity score
- Language
- User/workspace context
- Available plugins
- Policy constraints
- Historical performance
- Cost and latency budgets
- Risk level

## 3. Routing Outputs
- selectedAgent
- selectedTools
- strategy
- planShape
- fallbackChain
- confidence
- explanation
- requiredApprovals

## 4. Routing Modes
### 4.1 Rule-Based
- Phù hợp cho quyết định ổn định, dễ kiểm soát.
- Ưu tiên khi task thuộc domain rõ ràng.

### 4.2 Score-Based
- Tính điểm trên nhiều tiêu chí.
- Phù hợp khi có nhiều lựa chọn tương đương.

### 4.3 Hybrid
- Rule lọc trước, score chọn sau.
- Đây là mode mặc định khuyến nghị.

### 4.4 Fallback Routing
- Dùng khi agent chính fail, tool unavailable, hoặc confidence thấp.

## 5. Routing Signals
- semantic match
- tool availability
- permission fit
- expected cost
- latency estimate
- reliability score
- previous success rate
- user preference

## 6. Decision Policy
- Safety và permission luôn cao hơn cost.
- Exact domain match cao hơn generic capability.
- Nếu confidence thấp hơn ngưỡng, router phải chuyển sang clarify hoặc fallback.
- Nếu nhiều agent đồng điểm, ưu tiên agent có lịch sử thành công cao hơn.

## 7. Router Interface
### Input
- `TaskContext`
- `PolicyContext`
- `CapabilityRegistry`

### Output
- `RouteDecision`

### Required behaviors
- Deterministic for same input and same registry state.
- Explainable via reason codes.
- Cacheable for short periods nếu registry không đổi.

## 8. Route Decision Model
- `primaryTarget`
- `alternates`
- `tools`
- `strategy`
- `confidence`
- `reasons`
- `constraints`

## 9. Failure Handling
- No suitable plugin: return unsupported capability.
- Ambiguous route: ask clarification or replan.
- Policy conflict: block and explain.
- Tool outage: switch to fallback chain.

## 10. Router Contracts
- Router không được execute tool trực tiếp.
- Router chỉ chọn và giải thích.
- Executor mới là nơi thực thi.

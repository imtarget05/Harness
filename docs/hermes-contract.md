# Hermes Contract Specification

## 1. Role Definition

**Hermes** đóng vai trò là **Control Plane / Intelligent Router** trong hệ thống Harness.

- **Layer**: Middleware layer giữa API Gateway và Agent Execution
- **Primary Function**: Điều phối thông minh (intelligent orchestration) - quyết định route, plan, và tool selection
- **Not a**: Planner chi tiết, tool broker trực tiếp, hay execution engine

## 2. Input Contract

### 2.1 TaskContext
```typescript
interface TaskContext {
  taskId: string;
  userId: string;
  input: string;
  sessionId: string;
  metadata: {
    timestamp: string;
    source: 'cli' | 'api' | 'ui';
    priority: 'low' | 'normal' | 'high';
  };
  history?: ConversationSummary;
}
```

### 2.2 Plugin Manifest
```typescript
interface PluginManifest {
  plugins: Plugin[];
  capabilities: Capability[];
  version: string;
}

interface Plugin {
  id: string;
  name: string;
  version: string;
  capabilities: string[];
  endpoints: string[];
  auth?: AuthConfig;
  rateLimit?: RateLimitConfig;
}
```

### 2.3 Policy Context
```typescript
interface PolicyContext {
  userRole: string;
  permissions: string[];
  quotas: {
    dailyLimit: number;
    rateLimit: number;
  };
  allowedModels: string[];
  blockedPlugins: string[];
}
```

## 3. Output Contract

### 3.1 RouteDecision
```typescript
interface RouteDecision {
  agentType: 'planner' | 'executor' | 'evaluator' | 'multi-agent';
  model: string;
  confidence: number; // 0.0 - 1.0
  reasonCodes: string[];
  estimatedDuration: number; // milliseconds
}
```

### 3.2 Plan Decision
```typescript
interface PlanDecision {
  planId: string;
  steps: PlanStep[];
  fallbackChain: FallbackStep[];
  executionMode: 'sequential' | 'parallel' | 'dag';
  maxRetries: number;
}

interface PlanStep {
  stepId: string;
  action: string;
  pluginId?: string;
  dependencies: string[];
  timeout: number;
}
```

### 3.3 Tools Decision
```typescript
interface ToolsDecision {
  availableTools: string[];
  selectedTools: ToolSelection[];
  reasoning: string;
}

interface ToolSelection {
  toolId: string;
  priority: number;
  reason: string;
}
```

## 4. Endpoints

### 4.1 POST /route
**Purpose**: Quyết định agent type và model cho task

**Request**:
```json
{
  "context": TaskContext,
  "policy": PolicyContext
}
```

**Response**:
```json
{
  "decision": RouteDecision,
  "cacheHit": boolean,
  "processingTime": number
}
```

**Errors**:
- 400: Invalid input format
- 401: Unauthorized
- 429: Rate limit exceeded
- 503: Hermes unavailable

### 4.2 POST /plan
**Purpose**: Tạo execution plan cho task

**Request**:
```json
{
  "context": TaskContext,
  "policy": PolicyContext,
  "manifest": PluginManifest
}
```

**Response**:
```json
{
  "plan": PlanDecision,
  "validation": {
    "valid": boolean,
    "warnings": string[]
  }
}
```

**Errors**:
- 400: Invalid input or plan validation failed
- 403: Plugin access denied by policy
- 503: Hermes unavailable

### 4.3 POST /tools
**Purpose**: Chọn tools/plugins phù hợp cho task

**Request**:
```json
{
  "context": TaskContext,
  "manifest": PluginManifest,
  "policy": PolicyContext
}
```

**Response**:
```json
{
  "tools": ToolsDecision,
  "alternativeTools": string[]
}
```

**Errors**:
- 400: Invalid input
- 404: No matching tools found
- 503: Hermes unavailable

### 4.4 GET /healthz
**Purpose**: Health check

**Response**:
```json
{
  "status": "healthy" | "degraded" | "unhealthy",
  "version": string,
  "uptime": number,
  "dependencies": {
    "cache": "ok" | "error",
    "llm": "ok" | "error"
  }
}
```

## 5. Timeout & Retry Policy

### 5.1 Timeouts
| Endpoint | Timeout | Description |
|----------|---------|-------------|
| /route | 500ms | Fast decision |
| /plan | 2000ms | Complex planning |
| /tools | 1000ms | Tool selection |
| /healthz | 100ms | Health check |

### 5.2 Fallback Chain

**Route Fallback**:
1. Primary model → Secondary model → Default model
2. Intelligent routing → Round-robin → Random

**Plan Fallback**:
1. Detailed plan → Simplified plan → Direct execution
2. Multi-agent → Single agent → CLI fallback

**Tools Fallback**:
1. Preferred plugins → Alternative plugins → Built-in tools
2. Remote plugins → Local plugins → No plugins

## 6. Responsibility Matrix

### 6.1 Hermes Responsibilities
| Responsibility | Control Level |
|----------------|---------------|
| Route decision | Full control |
| Model selection | Full control |
| Tool selection | Full control |
| Plan high-level | Advisory (Harness can override) |
| Fallback selection | Full control |

### 6.2 Harness Responsibilities
| Responsibility | Control Level |
|----------------|---------------|
| Execution engine | Full control |
| Policy enforcement | Full control |
| Cost management | Full control |
| Authentication/Authorization | Full control |
| Rate limiting | Full control |
| Final output format | Full control |

### 6.3 Shared Responsibilities
- **Task parsing**: Hermes parses intent, Harness validates
- **Error handling**: Hermes provides fallback, Harness executes
- **Logging**: Both log independently
- **Metrics**: Hermes reports routing metrics, Harness reports execution metrics

## 7. Integration Points

### 7.1 With API Gateway
- Hermes receives requests via API Gateway
- Gateway adds auth headers before forwarding
- Gateway enforces rate limits (not Hermes)

### 7.2 With Agent Execution
- Harness calls Hermes before agent execution
- Hermes returns decision objects
- Harness executes and reports back to Hermes (optional)

### 7.3 With Policy Engine
- Policy context passed to Hermes
- Hermes respects policy constraints
- Harness enforces final policy check

## 8. Caching Strategy

- **Route decisions**: Cache with TTL 5 minutes
- **Plan decisions**: Cache with TTL 10 minutes
- **Tool decisions**: Cache with TTL 5 minutes
- **Cache key**: Hash(context.input + context.userId + policy.version)

## 9. Versioning

- **API Version**: v1 (initial)
- **Contract Version**: 1.0.0
- **Backward Compatibility**: Maintain for 2 minor versions
- **Deprecation Policy**: 2 release notice before breaking changes
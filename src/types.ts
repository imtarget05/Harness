export interface TaskRequest {
  input: string;
  // other request fields
}

export interface Intent {
  summary: string;
  domain: string;
  // other intent fields
}

export interface TaskContext {
  intent: Intent;
  // other context fields
}

export interface PluginManifest {
  name: string;
  agent: string;
  tools: string[];
  domain: string;
}

export interface Plugin {
  manifest: PluginManifest;
  path: string;
}

/* CapabilityRegistry implemented as class in src/services/registry/capability-registry.ts */

export interface RouteDecision {
  selectedAgent: string;
  selectedTools?: string[];
  strategy?: string;
  confidence?: number;
  explanation: string;
}

export interface PlanDecision {
  planId: string;
  steps: any[];
  fallbackChain: any[];
  executionMode: string;
  maxRetries: number;
}
 
export interface ToolsDecision {
  availableTools: string[];
  selectedTools: any[];
  reasoning: string;
}
 
export interface InternalTool {
  id: string;
  name: string;
  capabilities: string[];
}

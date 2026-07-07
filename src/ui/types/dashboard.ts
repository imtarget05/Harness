// Dashboard data model definitions

// Task status enumeration
export type TaskStatus =
  | 'queued'
  | 'running'
  | 'success'
  | 'failed'
  | 'stalled'
  | 'skipped'
  | 'cancelled';

// Lane status enumeration
export type LaneStatus = 'idle' | 'running' | 'warning' | 'failed' | 'completed';

// Timeline node interface
export interface TimelineNode {
  id: string;
  label: string;
  timestamp: string; // ISO string
  status: TaskStatus;
  laneId: string;
  metadata?: Record<string, unknown>;
  parentNodeId?: string;
  artifactIds?: string[];
}

// Task interface
export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  durationMs?: number;
  retryCount: number;
  source?: string;
  outputSummary?: string;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

// Artifact interface
export interface Artifact {
  id: string;
  laneId: string;
  taskId?: string;
  name: string;
  type: string;
  previewUrl?: string;
  createdAt: string; // ISO string
  sizeBytes?: number;
}

// Lane interface
export interface Lane {
  id: string;
  name: string;
  description?: string;
  status: LaneStatus;
  progress: number; // 0‑100
  startedAt?: string; // ISO string
  updatedAt?: string; // ISO string
  owner?: string;
  tags?: string[];
  tasks: Task[];
  metrics?: Record<string, unknown>;
}

// Dashboard summary interface
export interface DashboardSummary {
  totalLanes: number;
  runningLanes: number;
  stalledLanes: number;
  failedLanes: number;
  completedLanes: number;
}
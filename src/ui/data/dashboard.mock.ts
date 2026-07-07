import { Lane, Task, Artifact, TimelineNode, DashboardSummary } from '../types/dashboard';

// Mock tasks
const mockTasks: Task[] = [
  { id: 't1', title: 'Implement feature X', status: 'running', retryCount: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 't2', title: 'Write tests', status: 'queued', retryCount: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

// Mock lanes
export const mockLanes: Lane[] = [
  {
    id: 'lane-1',
    name: 'Chat bubble tables: scroll + sticky header',
    description: 'Fix scrolling and sticky headers in chat bubbles',
    status: 'running',
    progress: 45,
    tasks: mockTasks,
    tags: ['ui', 'bug'],
    owner: 'user-1',
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'lane-2',
    name: 'Codebase quick-wins refactor',
    description: 'Refactor quick-wins in the codebase',
    status: 'warning',
    progress: 80,
    tasks: [],
    tags: ['refactor'],
    owner: 'user-2',
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'lane-3',
    name: 'Investigate panel clipping fix + chat max iterations 10->20',
    description: 'Panel clipping and iteration adjustment',
    status: 'failed',
    progress: 20,
    tasks: [],
    tags: ['investigation'],
    owner: 'user-3',
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Mock timeline nodes
export const mockTimelineNodes: TimelineNode[] = [
  { id: 'n1', label: 'ingest', timestamp: new Date().toISOString(), status: 'success', laneId: 'lane-1' },
  { id: 'n2', label: 'validate', timestamp: new Date().toISOString(), status: 'running', laneId: 'lane-1' },
  { id: 'n3', label: 'enrich', timestamp: new Date().toISOString(), status: 'stalled', laneId: 'lane-1', parentNodeId: 'n2' },
  { id: 'n4', label: 'execute', timestamp: new Date().toISOString(), status: 'queued', laneId: 'lane-1' },
  { id: 'n5', label: 'evaluate', timestamp: new Date().toISOString(), status: 'queued', laneId: 'lane-1' },
  { id: 'n6', label: 'deploy', timestamp: new Date().toISOString(), status: 'queued', laneId: 'lane-1' },
  { id: 'n7', label: 'monitor', timestamp: new Date().toISOString(), status: 'queued', laneId: 'lane-1' },
];

// Mock artifacts
export const mockArtifacts: Artifact[] = [
  { id: 'art-1', laneId: 'lane-1', taskId: 'task-1', name: 'Screenshot.png', type: 'image', previewUrl: 'https://via.placeholder.com/150', createdAt: '2023-10-27T10:01:30Z' },
  { id: 'art-2', laneId: 'lane-1', taskId: 'task-2', name: 'results.json', type: 'json', createdAt: '2023-10-27T10:02:15Z' },
  { id: 'art-3', laneId: 'lane-1', taskId: 'task-3', name: 'debug.log', type: 'log', createdAt: '2023-10-27T10:02:45Z' },
  { id: 'art-4', laneId: 'lane-1', taskId: 'task-4', name: 'performance.json', type: 'report', createdAt: '2023-10-27T10:03:00Z' },
  { id: 'art-5', laneId: 'lane-1', taskId: 'task-5', name: 'coverage.svg', type: 'chart', createdAt: '2023-10-27T10:04:00Z' },
];

// Dashboard summary
export const mockDashboardSummary: DashboardSummary = {
  totalLanes: mockLanes.length,
  runningLanes: mockLanes.filter(l => l.status === 'running').length,
  stalledLanes: mockLanes.filter(l => l.status === 'warning').length, // Using warning as stalled proxy
  failedLanes: mockLanes.filter(l => l.status === 'failed').length,
  completedLanes: mockLanes.filter(l => l.status === 'completed').length,
};
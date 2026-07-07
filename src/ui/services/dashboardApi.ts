import { DashboardSummary, Lane, Artifact, TimelineNode } from '../types/dashboard';
import { mockDashboardSummary, mockLanes, mockArtifacts, mockTimelineNodes } from '../data/dashboard.mock';

// TODO: The following endpoints need to be implemented in the backend API (src/api/server.ts):
// GET /v1/dashboard/summary - to fetch DashboardSummary
// GET /v1/lanes - to fetch Lane[]
// GET /v1/lanes/:id - to fetch Lane
// POST /v1/lanes - to create a new lane
// POST /v1/lanes/:id/retry - to retry a failed/stalled lane
// POST /v1/lanes/:id/cancel - to cancel a running lane
// GET /v1/lanes/:id/artifacts - to fetch Artifact[] for a lane
// GET /v1/lanes/:id/timeline - to fetch TimelineNode[] for a lane

export class DashboardApi {
  // Using in-memory mock data as fallback until real endpoints are available
  private summary: DashboardSummary = { ...mockDashboardSummary };
  private lanes: Lane[] = [...mockLanes];
  
  async getDashboardSummary(): Promise<DashboardSummary> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => resolve({ ...this.summary }), 300));
  }

  async getLanes(): Promise<Lane[]> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => resolve([...this.lanes]), 300));
  }

  async getLaneById(id: string): Promise<Lane | undefined> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => resolve(this.lanes.find(l => l.id === id)), 150));
  }

  async createLane(name: string): Promise<Lane> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => {
      const newLane: Lane = {
        id: `lane-${Date.now()}`,
        name,
        status: 'idle',
        progress: 0,
        tasks: [],
        tags: [],
        owner: 'user-x',
        startedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      this.lanes = [newLane, ...this.lanes];
      this.summary.totalLanes++;
      resolve({ ...newLane });
    }, 400));
  }

  async retryLane(id: string): Promise<Lane> {
    // Fallback mock implementation
    return new Promise((resolve, reject) => setTimeout(() => {
      const index = this.lanes.findIndex(l => l.id === id);
      if (index === -1) {
        reject(new Error(`Lane ${id} not found`));
        return;
      }
      
      const lane = { ...this.lanes[index] };
      const oldStatus = lane.status;
      
      lane.status = 'running';
      lane.progress = 10;
      
      this.lanes[index] = lane;
      
      if (oldStatus === 'failed') this.summary.failedLanes = Math.max(0, this.summary.failedLanes - 1);
      this.summary.runningLanes++;
      
      resolve({ ...lane });
    }, 300));
  }

  async cancelLane(id: string): Promise<Lane> {
    // Fallback mock implementation
    return new Promise((resolve, reject) => setTimeout(() => {
      const index = this.lanes.findIndex(l => l.id === id);
      if (index === -1) {
        reject(new Error(`Lane ${id} not found`));
        return;
      }
      
      const lane = { ...this.lanes[index] };
      const oldStatus = lane.status;
      
      lane.status = 'idle';
      lane.progress = 0;
      
      this.lanes[index] = lane;
      
      if (oldStatus === 'running') this.summary.runningLanes = Math.max(0, this.summary.runningLanes - 1);
      
      resolve({ ...lane });
    }, 300));
  }

  async getArtifacts(laneId: string): Promise<Artifact[]> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => {
      resolve(mockArtifacts.filter(art => art.laneId === laneId));
    }, 200));
  }

  async getTimelineNodes(laneId: string): Promise<TimelineNode[]> {
    // Fallback mock implementation
    return new Promise(resolve => setTimeout(() => {
      resolve(mockTimelineNodes.filter(node => node.laneId === laneId));
    }, 200));
  }
}

export const dashboardApi = new DashboardApi();

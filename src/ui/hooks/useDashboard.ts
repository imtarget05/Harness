import { useState, useMemo, useCallback, useEffect } from 'react';
import { Lane, Artifact, LaneStatus, DashboardSummary, TimelineNode } from '../types/dashboard';
import { dashboardApi } from '../services/dashboardApi';
import { mockArtifacts, mockTimelineNodes } from '../data/dashboard.mock';

export const useDashboard = () => {
  const [lanes, setLanes] = useState<Lane[]>([]);
  const [artifacts] = useState<Artifact[]>(mockArtifacts); // Keep mock for now
  const [timelineNodes] = useState<TimelineNode[]>(mockTimelineNodes); // Keep mock for now
  const [dashboardSummary, setDashboardSummary] = useState<DashboardSummary | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [showSettings, setShowSettings] = useState(false);
  const [selectedLaneId, setSelectedLaneId] = useState<string | null>(null);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<LaneStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [summary, lanesData] = await Promise.all([
        dashboardApi.getDashboardSummary(),
        dashboardApi.getLanes(),
      ]);
      setDashboardSummary(summary);
      setLanes(lanesData);
    } catch (e: any) {
      console.error('Dashboard fetch error:', e);
      setError(e.message || 'Failed to fetch dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addLane = useCallback(async () => {
    try {
      const newLane = await dashboardApi.createLane('New API Lane');
      setLanes(prevLanes => [newLane, ...prevLanes]);
      // Re-fetch summary to reflect changes
      const summary = await dashboardApi.getDashboardSummary();
      setDashboardSummary(summary);
    } catch (e: any) {
      setError(e.message || 'Failed to add lane.');
    }
  }, []);

  const retryLane = useCallback(async (laneId: string) => {
    try {
      const updatedLane = await dashboardApi.retryLane(laneId);
      setLanes(prevLanes =>
        prevLanes.map(lane => (lane.id === laneId ? updatedLane : lane))
      );
      const summary = await dashboardApi.getDashboardSummary();
      setDashboardSummary(summary);
    } catch (e: any) {
      setError(e.message || `Failed to retry lane ${laneId}.`);
    }
  }, []);

  const cancelLane = useCallback(async (laneId: string) => {
    try {
      const updatedLane = await dashboardApi.cancelLane(laneId);
      setLanes(prevLanes =>
        prevLanes.map(lane => (lane.id === laneId ? updatedLane : lane))
      );
      const summary = await dashboardApi.getDashboardSummary();
      setDashboardSummary(summary);
    } catch (e: any) {
      setError(e.message || `Failed to cancel lane ${laneId}.`);
    }
  }, []);

  const filteredLanes = useMemo(() => {
    return lanes
      .filter(lane => statusFilter === 'all' || lane.status === statusFilter)
      .filter(lane => lane.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [lanes, statusFilter, searchQuery]);

  return {
    // State
    lanes: filteredLanes,
    artifacts,
    timelineNodes,
    dashboardSummary,
    loading,
    error,
    showSettings,
    selectedLaneId,
    selectedArtifactId,
    statusFilter,
    searchQuery,

    // Actions
    addLane,
    retryLane,
    cancelLane,
    setShowSettings,
    setSelectedLaneId,
    setSelectedArtifactId,
    setStatusFilter,
    setSearchQuery,
    refetch: fetchData,
  };
};

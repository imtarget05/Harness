import React from 'react';
import { TopBar } from './components/TopBar';
import { ArtifactStrip } from './components/ArtifactStrip';
import { LaneTimeline } from './components/LaneTimeline';
import { LaneBoard } from './components/LaneBoard';
import { HermesSettings } from './HermesSettings';
import { useDashboard } from './hooks/useDashboard';
import { LoadingState } from './components/LoadingState';
import { EmptyState } from './components/EmptyState';
import { LaneDetailPanel } from './components/LaneDetailPanel';
// @ts-ignore
import './styles/dashboard.css';
// @ts-ignore
import './styles/tokens.css';

export const App: React.FC = () => {
  const {
    lanes,
    artifacts,
    timelineNodes,
    dashboardSummary,
    loading,
    error,
    showSettings,
    selectedLaneId,
    addLane,
    retryLane,
    cancelLane,
    setShowSettings,
    setSelectedLaneId,
    setSelectedArtifactId,
    setStatusFilter,
    setSearchQuery,
    refetch,
  } = useDashboard();

  if (loading && !dashboardSummary) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <EmptyState 
        message={error} 
        actionLabel="Retry" 
        onAction={refetch} 
      />
    );
  }
  
  if (!dashboardSummary) {
    return (
      <EmptyState 
        message="Could not load dashboard summary." 
        actionLabel="Retry" 
        onAction={refetch} 
      />
    );
  }

  return (
    <div className="dashboard">
      <TopBar
        summary={dashboardSummary}
        onAddLane={addLane}
        onOpenSettings={() => setShowSettings(true)}
        onSearch={setSearchQuery}
        onFilter={setStatusFilter}
      />
      <LaneTimeline nodes={timelineNodes} />
      <ArtifactStrip artifacts={artifacts} onArtifactSelect={(artifact) => setSelectedArtifactId(artifact.id)} />
      
      {loading && lanes.length === 0 ? (
        <LoadingState />
      ) : lanes.length === 0 ? (
        <EmptyState 
          message="There are no lanes matching your current filters. Try adding a new lane or adjusting your search."
          actionLabel="Add Lane"
          onAction={addLane}
        />
      ) : (
        <LaneBoard
          lanes={lanes}
          onViewDetails={(lane) => setSelectedLaneId(lane.id)}
          onRetry={(lane) => retryLane(lane.id)}
          onCancel={(lane) => cancelLane(lane.id)}
        />
      )}
      
      {showSettings && <HermesSettings onClose={() => setShowSettings(false)} />}
      
      {selectedLaneId && (
        <LaneDetailPanel 
          laneId={selectedLaneId} 
          onClose={() => setSelectedLaneId(null)}
          onRetry={retryLane}
          onCancel={cancelLane}
        />
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Lane, Artifact, TimelineNode } from '../types/dashboard';
import { dashboardApi } from '../services/dashboardApi';
import { TaskStatusBadge } from './TaskStatusBadge';
import { LaneTimeline } from './LaneTimeline';
import { ArtifactStrip } from './ArtifactStrip';
import { LoadingState } from './LoadingState';
import { EmptyState } from './EmptyState';
import './LaneDetailPanel.css';

interface LaneDetailPanelProps {
  laneId: string;
  onClose: () => void;
  onRetry: (laneId: string) => void;
  onCancel: (laneId: string) => void;
}

export const LaneDetailPanel: React.FC<LaneDetailPanelProps> = ({
  laneId,
  onClose,
  onRetry,
  onCancel,
}) => {
  const [lane, setLane] = useState<Lane | null>(null);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [timelineNodes, setTimelineNodes] = useState<TimelineNode[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLaneDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedLane = await dashboardApi.getLaneById(laneId);
      if (!fetchedLane) {
        throw new Error(`Lane ${laneId} not found.`);
      }
      setLane(fetchedLane);

      // Fetch artifacts
      const fetchedArtifacts = await dashboardApi.getArtifacts(laneId);
      // Filter artifacts for this lane
      const laneArtifacts = fetchedArtifacts.filter((art) => art.laneId === laneId);
      setArtifacts(laneArtifacts);

      const laneTimeline = await dashboardApi.getTimelineNodes(laneId);
      setTimelineNodes(laneTimeline);
    } catch (e) {
      const err = e as Error;
      setError(err.message || 'Failed to load details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLaneDetails();
  }, [laneId]);

  const handleRetry = async () => {
    if (!lane) return;
    onRetry(lane.id);
    // Reload state after a short delay to reflect changes
    setTimeout(fetchLaneDetails, 300);
  };

  const handleCancel = async () => {
    if (!lane) return;
    onCancel(lane.id);
    setTimeout(fetchLaneDetails, 300);
  };

  if (loading) {
    return (
      <div className="lane-detail-backdrop" onClick={onClose}>
        <div className="lane-detail-panel" onClick={(e) => e.stopPropagation()}>
          <button className="panel-close-btn" onClick={onClose}>&times;</button>
          <div className="panel-loading-wrapper">
            <LoadingState />
          </div>
        </div>
      </div>
    );
  }

  if (error || !lane) {
    return (
      <div className="lane-detail-backdrop" onClick={onClose}>
        <div className="lane-detail-panel" onClick={(e) => e.stopPropagation()}>
          <button className="panel-close-btn" onClick={onClose}>&times;</button>
          <div className="panel-error-wrapper">
            <EmptyState message={error || 'No lane data available.'} actionLabel="Retry" onAction={fetchLaneDetails} />
          </div>
        </div>
      </div>
    );
  }

  const isRetryEnabled = lane.status === 'failed' || lane.status === 'warning';
  const isCancelEnabled = lane.status === 'running';

  return (
    <div className="lane-detail-backdrop" onClick={onClose}>
      <div className="lane-detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div className="panel-title-section">
            <h2>{lane.name}</h2>
            <TaskStatusBadge status={lane.status} />
          </div>
          <button className="panel-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="panel-body">
          {/* Metadata Section */}
          <section className="panel-section info-section">
            <div className="meta-grid">
              <div className="meta-item">
                <span className="meta-label">Progress</span>
                <div className="progress-display">
                  <div className="progress-bar-bg">
                    <div 
                      className={`progress-bar-fg status-${lane.status}`} 
                      style={{ width: `${lane.progress}%` }} 
                    />
                  </div>
                  <span className="progress-percent">{lane.progress}%</span>
                </div>
              </div>
              {lane.startedAt && (
                <div className="meta-item">
                  <span className="meta-label">Started At</span>
                  <span className="meta-value">{new Date(lane.startedAt).toLocaleString()}</span>
                </div>
              )}
              {lane.updatedAt && (
                <div className="meta-item">
                  <span className="meta-label">Last Updated</span>
                  <span className="meta-value">{new Date(lane.updatedAt).toLocaleString()}</span>
                </div>
              )}
              {lane.owner && (
                <div className="meta-item">
                  <span className="meta-label">Owner</span>
                  <span className="meta-value">{lane.owner}</span>
                </div>
              )}
            </div>
            {lane.description && (
              <div className="lane-desc">
                <span className="meta-label">Description</span>
                <p>{lane.description}</p>
              </div>
            )}
            {lane.tags && lane.tags.length > 0 && (
              <div className="lane-tags-container">
                <span className="meta-label">Tags</span>
                <div className="lane-detail-tags">
                  {lane.tags.map(tag => (
                    <span key={tag} className="detail-tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Action buttons */}
          <div className="panel-actions">
            <button 
              className="btn-action btn-retry-action" 
              disabled={!isRetryEnabled}
              onClick={handleRetry}
            >
              🔄 Retry Lane
            </button>
            <button 
              className="btn-action btn-cancel-action" 
              disabled={!isCancelEnabled}
              onClick={handleCancel}
            >
              🛑 Cancel Lane
            </button>
          </div>

          {/* Tasks list */}
          <section className="panel-section">
            <h3>Tasks ({lane.tasks.length})</h3>
            {lane.tasks.length === 0 ? (
              <p className="no-data-text">No tasks present in this lane.</p>
            ) : (
              <div className="tasks-list">
                {lane.tasks.map((task) => (
                  <div key={task.id} className="task-detail-card">
                    <div className="task-card-header">
                      <span className="task-title">{task.title}</span>
                      <TaskStatusBadge status={task.status} />
                    </div>
                    {task.outputSummary && (
                      <div className="task-output-summary">
                        <strong>Output Summary:</strong>
                        <pre>{task.outputSummary}</pre>
                      </div>
                    )}
                    <div className="task-meta">
                      {task.durationMs !== undefined && (
                        <span>Duration: {(task.durationMs / 1000).toFixed(1)}s</span>
                      )}
                      <span>Retries: {task.retryCount}</span>
                      {task.source && <span>Source: {task.source}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Lane specific timeline */}
          <section className="panel-section">
            <h3>Timeline</h3>
            {timelineNodes.length === 0 ? (
              <p className="no-data-text">No timeline records for this lane.</p>
            ) : (
              <div className="lane-vertical-timeline">
                {timelineNodes.map((node) => (
                  <div key={node.id} className="timeline-detail-item">
                    <div className="timeline-detail-marker">
                      <span className={`marker-dot status-${node.status}`} />
                    </div>
                    <div className="timeline-detail-content">
                      <div className="timeline-node-header">
                        <strong>{node.label}</strong>
                        <TaskStatusBadge status={node.status} />
                      </div>
                      <span className="timeline-node-time">
                        {new Date(node.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Artifacts List */}
          <section className="panel-section">
            <h3>Artifacts ({artifacts.length})</h3>
            {artifacts.length === 0 ? (
              <p className="no-data-text">No artifacts generated by this lane.</p>
            ) : (
              <div className="artifacts-detail-grid">
                {artifacts.map((art) => (
                  <div key={art.id} className="artifact-detail-item">
                    <div className="artifact-detail-icon">
                      {art.type === 'image' ? '🖼️' : '📄'}
                    </div>
                    <div className="artifact-detail-info">
                      <span className="art-name" title={art.name}>{art.name}</span>
                      <span className="art-type">{art.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Log Placeholder */}
          <section className="panel-section">
            <h3>Execution Logs</h3>
            <div className="log-placeholder">
              <span className="log-icon">📟</span>
              <p>Execution logs streaming is not connected yet.</p>
              <span className="log-sub">API logs support will be integrated soon.</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

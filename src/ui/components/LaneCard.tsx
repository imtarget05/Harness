import React from 'react';
import { Lane, Task } from '../types/dashboard';
import { TaskStatusBadge } from './TaskStatusBadge';
import './LaneCard.css';

interface LaneCardProps {
  lane: Lane;
  onViewDetails: (lane: Lane) => void;
  onRetry: (lane: Lane) => void;
  onCancel: (lane: Lane) => void;
}

export const LaneCard: React.FC<LaneCardProps> = ({ lane, onViewDetails, onRetry, onCancel }) => {
  const { name, status, progress, description, tags, tasks, updatedAt } = lane;

  const isRetryEnabled = status === 'failed' || status === 'warning';
  const isCancelEnabled = status === 'running';

  // Sort or prioritize tasks to get the running one or the latest failed one
  const getFeaturedTask = (): Task | undefined => {
    if (!tasks || tasks.length === 0) return undefined;
    const runningTask = tasks.find(t => t.status === 'running');
    if (runningTask) return runningTask;
    const failedTask = tasks.find(t => t.status === 'failed');
    if (failedTask) return failedTask;
    return tasks[tasks.length - 1];
  };

  const featuredTask = getFeaturedTask();
  const displayedTasks = tasks ? tasks.slice(0, 3) : [];
  const totalTasksCount = tasks ? tasks.length : 0;
  const timeStr = updatedAt ? new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Unknown';

  return (
    <div className={`lane-card border-status-${status.toLowerCase()}`}>
      <div className="lane-card-header">
        <div className="lane-card-title-area">
          <h3 className="lane-card-name" title={name}>{name}</h3>
          <TaskStatusBadge status={status} />
        </div>
        <button className="menu-button-placeholder" aria-label="More actions">⋮</button>
      </div>

      <div className="lane-card-body">
        {description && <p className="lane-card-description">{description}</p>}
        
        {tags && tags.length > 0 && (
          <div className="lane-card-tags">
            {tags.map(tag => (
              <span key={tag} className="lane-card-tag">{tag}</span>
            ))}
          </div>
        )}

        <div className="lane-progress-container">
          <div className="lane-progress-label">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="lane-progress-bar-bg">
            <div 
              className={`lane-progress-bar-fg status-${status.toLowerCase()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="lane-tasks-summary">
          <div className="lane-tasks-count">
            <span>Tasks</span>
            <span className="badge">{totalTasksCount}</span>
          </div>

          {featuredTask && (
            <div className="featured-task">
              <span className="featured-task-prefix">Featured:</span>
              <span className="featured-task-title">{featuredTask.title}</span>
              <TaskStatusBadge status={featuredTask.status} />
            </div>
          )}

          {displayedTasks.length > 0 && (
            <ul className="lane-tasks-list">
              {displayedTasks.map(task => (
                <li key={task.id} className="lane-task-item">
                  <span className="lane-task-title">{task.title}</span>
                  <TaskStatusBadge status={task.status} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lane-card-meta">
          <span>Updated: {timeStr}</span>
        </div>
      </div>

      <div className="lane-card-actions">
        <button className="btn-details" onClick={() => onViewDetails(lane)}>View details</button>
        <button 
          className="btn-retry" 
          disabled={!isRetryEnabled} 
          onClick={() => onRetry(lane)}
        >
          Retry
        </button>
        <button 
          className="btn-cancel" 
          disabled={!isCancelEnabled} 
          onClick={() => onCancel(lane)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

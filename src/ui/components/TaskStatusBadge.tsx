import React from 'react';
import { LaneStatus, TaskStatus } from '../types/dashboard';
import './TaskStatusBadge.css';

interface TaskStatusBadgeProps {
  status: TaskStatus | LaneStatus;
}

const statusIcons: Record<TaskStatus | LaneStatus, string> = {
  queued: '🕒',
  running: '🏃‍♂️',
  success: '✅',
  completed: '✅',
  failed: '❌',
  stalled: '⚠️',
  warning: '⚠️',
  skipped: '⏭️',
  cancelled: '🛑',
  idle: '🕒',
};

export const TaskStatusBadge: React.FC<TaskStatusBadgeProps> = ({ status }) => {
  const normalizedStatus = status.toLowerCase() as TaskStatus | LaneStatus;
  const icon = statusIcons[normalizedStatus] || '❔';

  return (
    <span className={`status-badge status-${normalizedStatus}`} title={normalizedStatus}>
      <span className="status-icon">{icon}</span>
      <span className="status-text">{normalizedStatus}</span>
    </span>
  );
};

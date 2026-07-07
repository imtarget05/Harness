import React from 'react';
import { TimelineNode as TimelineNodeType } from '../types/dashboard';
import './TimelineNode.css';

interface TimelineNodeProps {
  node: TimelineNodeType;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({ node }) => {
  const { label, status, timestamp } = node;
  const time = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`timeline-node ${status}`} title={`${label} - ${status} at ${time}`}>
      <div className="node-status-dot"></div>
      <div className="node-label">{label}</div>
      <div className="node-timestamp">{time}</div>
    </div>
  );
};

import React from 'react';
import { TimelineNode as TimelineNodeType } from '../types/dashboard';
import { TimelineNode } from './TimelineNode';
import { TimelineConnector } from './TimelineConnector';
import './LaneTimeline.css';

interface LaneTimelineProps {
  nodes: TimelineNodeType[];
}

export const LaneTimeline: React.FC<LaneTimelineProps> = ({ nodes }) => {
  // sort by timestamp
  const sorted = [...nodes].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return (
    <div className="lane-timeline" role="list" aria-label="Timeline of lane execution">
      {sorted.map((node, index) => (
        <React.Fragment key={node.id}>
          <TimelineNode node={node} />
          {index < sorted.length - 1 && (
            <TimelineConnector fromStatus={node.status} isBranch={!!node.parentNodeId} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

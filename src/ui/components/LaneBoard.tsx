import React from 'react';
import { LaneCard } from './LaneCard';
import { Lane } from '../types/dashboard';
import { EmptyState } from './EmptyState';
import './LaneBoard.css';

interface LaneBoardProps {
  lanes: Lane[];
  onViewDetails?: (lane: Lane) => void;
  onRetry?: (lane: Lane) => void;
  onCancel?: (lane: Lane) => void;
}

export const LaneBoard: React.FC<LaneBoardProps> = ({ 
  lanes,
  onViewDetails = () => {},
  onRetry = () => {},
  onCancel = () => {}
}) => {
  if (!lanes || lanes.length === 0) {
    return (
      <section className="lane-board-empty">
        <EmptyState message="No lanes available. There are currently no active workspace workflows or runs to display." />
      </section>
    );
  }

  return (
    <section className="lane-board">
      <div className="lane-grid">
        {lanes.map(lane => (
          <div key={lane.id} className="lane-grid-item">
            <LaneCard 
              lane={lane} 
              onViewDetails={onViewDetails}
              onRetry={onRetry}
              onCancel={onCancel}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

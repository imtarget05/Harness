import React from 'react';
import { TaskStatus } from '../types/dashboard';
import './TimelineConnector.css';

interface TimelineConnectorProps {
  fromStatus: TaskStatus;
  isBranch: boolean;
}

export const TimelineConnector: React.FC<TimelineConnectorProps> = ({ fromStatus, isBranch }) => {
  return <div className={`timeline-connector ${fromStatus} ${isBranch ? 'branch' : ''}`}></div>;
};

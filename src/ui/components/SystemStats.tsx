import React from 'react';
import { DashboardSummary } from '../types/dashboard';
import './SystemStats.css';

interface SystemStatsProps {
  summary: DashboardSummary;
}

const StatPill: React.FC<{ label: string; value: number; className?: string }> = ({ label, value, className }) => (
  <div className={`stat-pill ${className || ''}`} aria-label={`${value} ${label}`}>
    <span className="stat-value">{value}</span>
    <span className="stat-label">{label}</span>
  </div>
);

export const SystemStats: React.FC<SystemStatsProps> = ({ summary }) => (
  <div className="system-stats">
    <StatPill label="Total Lanes" value={summary.totalLanes ?? 0} />
    <StatPill label="Running" value={summary.runningLanes ?? 0} className="running" />
    <StatPill label="Stalled" value={summary.stalledLanes ?? 0} className="stalled" />
    <StatPill label="Failed" value={summary.failedLanes ?? 0} className="failed" />
  </div>
);

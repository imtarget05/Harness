import React from 'react';
import { SystemStats } from './SystemStats';
import { DashboardSummary, LaneStatus } from '../types/dashboard';
import './TopBar.css';

interface TopBarProps {
  summary: DashboardSummary;
  onAddLane: () => void;
  onOpenSettings: () => void;
  onSearch?: (query: string) => void;
  onFilter?: (status: LaneStatus | 'all') => void;
}

export const TopBar: React.FC<TopBarProps> = ({ 
  summary, 
  onAddLane, 
  onOpenSettings,
  onSearch = () => {},
  onFilter = () => {}
}) => (
  <header className="top-bar panel">
    <div className="brand-container">
      <h1 className="brand-title">Feature Harness</h1>
      <p className="brand-subtitle">Default Workspace</p>
    </div>
    
    <div className="stats-container">
      <SystemStats summary={summary} />
    </div>

    <div className="filters-container" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <input 
        type="text" 
        placeholder="Search lanes..." 
        onChange={(e) => onSearch(e.target.value)}
        className="search-input"
        style={{
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
          fontSize: '0.9rem'
        }}
      />
      <select 
        onChange={(e) => onFilter(e.target.value as LaneStatus | 'all')}
        className="filter-select"
        style={{
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          border: '1px solid #444',
          background: '#222',
          color: '#fff',
          fontSize: '0.9rem',
          cursor: 'pointer'
        }}
      >
        <option value="all">All statuses</option>
        <option value="idle">Idle</option>
        <option value="running">Running</option>
        <option value="completed">Completed</option>
        <option value="failed">Failed</option>
        <option value="warning">Stalled (Warning)</option>
      </select>
    </div>

    <div className="actions-container">
      <button className="button-primary" onClick={onAddLane}>Add Lane</button>
      <button className="button-secondary" onClick={onOpenSettings}>Settings</button>
    </div>
  </header>
);

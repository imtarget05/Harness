import React from 'react';

interface EmptyStateProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message, actionLabel, onAction }) => (
  <div 
    style={{ 
      textAlign: 'center', 
      padding: '3rem 2rem', 
      color: 'var(--text-secondary, #aaa)', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      gap: '1rem',
      backgroundColor: 'var(--bg-secondary, #1e1e1e)',
      border: '1px solid var(--border-color, #333)',
      borderRadius: '8px',
      margin: '2rem auto',
      maxWidth: '500px',
    }}
  >
    <div style={{ fontSize: '1.1rem', fontWeight: 500 }}>{message}</div>
    {actionLabel && onAction && (
      <button 
        onClick={onAction}
        style={{
          background: 'var(--accent-primary, #007ff0)',
          color: '#fff',
          border: 'none',
          padding: '0.6rem 1.2rem',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'opacity 0.2s',
        }}
        onMouseOver={(e) => (e.currentTarget.style.opacity = '0.9')}
        onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
      >
        {actionLabel}
      </button>
    )}
  </div>
);

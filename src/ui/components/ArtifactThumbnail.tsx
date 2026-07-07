import React from 'react';
import { Artifact } from '../types/dashboard';
import './ArtifactThumbnail.css';

interface ArtifactThumbnailProps {
  artifact: Artifact;
  onClick: (artifact: Artifact) => void;
}

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'image': return '🖼️';
    case 'json': return '{" "}';
    case 'log': return '📝';
    case 'report': return '📊';
    case 'chart': return '📈';
    case 'document': return '📄';
    default: return '📄';
  }
};

export const ArtifactThumbnail: React.FC<ArtifactThumbnailProps> = ({ artifact, onClick }) => {
  const { name, type, previewUrl, createdAt, taskId } = artifact;
  const time = new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="artifact-thumbnail" onClick={() => onClick(artifact)} role="button" tabIndex={0}>
      <div className="artifact-preview">
        {previewUrl ? (
          <img src={previewUrl} alt={name} loading="lazy" />
        ) : (
          <div className="artifact-placeholder">
            <span className="artifact-icon">{getTypeIcon(type)}</span>
            <span className="artifact-type">{type}</span>
          </div>
        )}
      </div>
      <div className="artifact-info">
        <div className="artifact-name" title={name}>{name}</div>
        <div className="artifact-meta">
          <span className="artifact-time">{time}</span>
          {taskId && <span className="artifact-task">Task {taskId}</span>}
        </div>
      </div>
    </div>
  );
};

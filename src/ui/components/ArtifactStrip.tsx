import React from 'react';
import { Artifact } from '../types/dashboard';
import { ArtifactThumbnail } from './ArtifactThumbnail';
import './ArtifactStrip.css';

interface ArtifactStripProps {
  artifacts: Artifact[];
  onArtifactSelect: (artifact: Artifact) => void;
}

export const ArtifactStrip: React.FC<ArtifactStripProps> = ({ artifacts, onArtifactSelect }) => {
  const MAX_VISIBLE = 10;
  const visibleArtifacts = artifacts.slice(0, MAX_VISIBLE);
  const hiddenCount = artifacts.length - visibleArtifacts.length;

  return (
    <div className="artifact-strip">
      {visibleArtifacts.map(artifact => (
        <ArtifactThumbnail key={artifact.id} artifact={artifact} onClick={onArtifactSelect} />
      ))}
      {hiddenCount > 0 && (
        <div className="artifact-more-badge">
          +{hiddenCount} more
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';

interface HermesConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  timeout: number;
  retryCount: number;
  confidenceThreshold: number;
}

interface HermesSettingsProps {
  onClose?: () => void;
}

export const HermesSettings: React.FC<HermesSettingsProps> = ({ onClose = () => {} }) => {
  const [config, setConfig] = useState<HermesConfig | null>(null);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    fetch('/hermes/status')
      .then((r) => r.json())
      .then((data) => setConfig(data.config))
      .catch((e) => setMessage(`Load error: ${e.message}`));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            [name]:
              type === 'checkbox' ? checked : name === 'timeout' || name === 'retryCount' || name === 'confidenceThreshold' ? Number(value) : value,
          }
        : null,
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    try {
      const resp = await fetch('/hermes/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const result = await resp.json();
      if (result.success) {
        setMessage('Hermes configuration updated.');
        setConfig(result.config);
      } else {
        setMessage('Update failed.');
      }
    } catch (err) {
      const error = err as Error;
      setMessage(`Error: ${error.message}`);
    }
  };

  if (!config) {
    return (
      <div className="modal-backdrop">
        <div className="settings-panel panel">
          <div className="settings-header">
            <h3>Hermes Settings</h3>
            <button className="close-btn" onClick={onClose}>&times;</button>
          </div>
          <div>Loading Hermes settings…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop">
      <div className="settings-panel panel" style={{ width: '400px', maxWidth: '90%' }}>
        <div className="settings-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Hermes Settings</h2>
          <button className="close-btn" onClick={onClose} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input type="checkbox" name="enabled" checked={config.enabled} onChange={handleChange} />
            <span>Enabled</span>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Base URL</span>
            <input type="text" name="baseUrl" value={config.baseUrl} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>API Key</span>
            <input type="text" name="apiKey" value={config.apiKey} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Timeout (ms)</span>
            <input type="number" name="timeout" value={config.timeout} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Retry Count</span>
            <input type="number" name="retryCount" value={config.retryCount} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.85rem', color: '#aaa' }}>Confidence Threshold</span>
            <input type="number" step="0.01" name="confidenceThreshold" value={config.confidenceThreshold} onChange={handleChange} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          </label>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="submit" className="button-primary" style={{ flex: 1 }}>Save</button>
            <button type="button" className="button-secondary" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          </div>
        </form>
        {message && <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: message.includes('updated') ? '#4caf50' : '#f44336' }}>{message}</p>}
      </div>
    </div>
  );
};

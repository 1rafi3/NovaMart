import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  return (
    <div
      className="glass-panel animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 20px',
        borderLeft: `4px solid ${type === 'success' ? '#10b981' : '#ef4444'}`,
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}
    >
      {type === 'success' ? (
        <CheckCircle style={{ width: '20px', height: '20px', color: '#10b981' }} />
      ) : (
        <AlertCircle style={{ width: '20px', height: '20px', color: '#ef4444' }} />
      )}
      <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>{message}</span>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: '8px' }}
      >
        <X style={{ width: '16px', height: '16px' }} />
      </button>
    </div>
  );
};

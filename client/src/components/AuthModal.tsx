import React, { useState } from 'react';
import type { UserRole } from '../types';
import { api } from '../api';
import { X, LogIn, UserPlus, Shield, User } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (token: string, user: any) => void;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  onClose,
  onSuccess,
  onShowToast,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('USER');
  const [submitting, setSubmitting] = useState(false);

  const fillDemoAdmin = () => {
    setMode('login');
    setEmail('admin@example.com');
    setPassword('Admin@123456');
  };

  const fillDemoUser = () => {
    setMode('login');
    setEmail('john@example.com');
    setPassword('User@123456');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      if (mode === 'login') {
        const res = await api.auth.login({ email, password });
        if (res.success && res.data) {
          onShowToast(`Welcome back, ${res.data.user.name}!`, 'success');
          onSuccess(res.data.token, res.data.user);
          onClose();
        }
      } else {
        const res = await api.auth.register({ email, password, name, role });
        if (res.success && res.data) {
          onShowToast(`Account created successfully! Welcome, ${res.data.user.name}`, 'success');
          onSuccess(res.data.token, res.data.user);
          onClose();
        }
      }
    } catch (err: any) {
      onShowToast(err.message || 'Authentication failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '440px', padding: '28px' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.4rem', color: '#fff' }}>
            {mode === 'login' ? 'Sign In to Your Account' : 'Create New Account'}
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}>
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
          <button
            className={`btn ${mode === 'login' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1, borderRadius: 'var(--radius-sm)' }}
            onClick={() => setMode('login')}
          >
            <LogIn style={{ width: '16px', height: '16px' }} />
            Sign In
          </button>
          <button
            className={`btn ${mode === 'register' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1, borderRadius: 'var(--radius-sm)' }}
            onClick={() => setMode('register')}
          >
            <UserPlus style={{ width: '16px', height: '16px' }} />
            Register
          </button>
        </div>

        {/* Quick Demo Fill Buttons */}
        {mode === 'login' && (
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ flex: 1, fontSize: '0.78rem', borderColor: 'rgba(168, 85, 247, 0.4)', color: '#c084fc' }}
              onClick={fillDemoAdmin}
            >
              <Shield style={{ width: '14px', height: '14px' }} />
              Fill Demo Admin
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ flex: 1, fontSize: '0.78rem', borderColor: 'rgba(99, 102, 241, 0.4)', color: '#a5b4fc' }}
              onClick={fillDemoUser}
            >
              <User style={{ width: '14px', height: '14px' }} />
              Fill Demo User
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {mode === 'register' && (
            <>
              <div>
                <label className="input-label">Full Name *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="input-label">Account Role</label>
                <select
                  className="input-field"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                >
                  <option value="USER" style={{ background: '#111827' }}>USER (Standard Buyer/Seller)</option>
                  <option value="ADMIN" style={{ background: '#111827' }}>ADMIN (Full Permissions)</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="input-label">Email Address *</label>
            <input
              type="email"
              className="input-field"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="input-label">Password *</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '8px', height: '46px' }} disabled={submitting}>
            {submitting
              ? 'Authenticating...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

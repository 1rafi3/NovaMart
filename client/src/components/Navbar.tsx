import React from 'react';
import type { User } from '../types';
import { Store, PlusCircle, LogIn, LogOut, User as UserIcon, Shield, Layers } from 'lucide-react';

interface NavbarProps {
  user: User | null;
  onOpenAuth: () => void;
  onOpenCreateProduct: () => void;
  onOpenCreateCategory: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  onOpenAuth,
  onOpenCreateProduct,
  onOpenCreateCategory,
  onLogout,
}) => {
  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--accent-glow)' }}>
            <Store style={{ color: '#fff', width: '22px', height: '22px' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', margin: 0, lineHeight: 1.2 }}>
              Nova<span className="gradient-text">Mart</span>
            </h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', letterSpacing: '0.05em' }}>
              Your Trusted Online Marketplace
            </span>
          </div>
        </div>

        {/* User Navigation / Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <button className="btn btn-secondary btn-sm" onClick={onOpenCreateCategory}>
                  <Layers style={{ width: '16px', height: '16px' }} />
                  Add Category
                </button>
              )}

              <button className="btn btn-primary btn-sm" onClick={onOpenCreateProduct}>
                <PlusCircle style={{ width: '16px', height: '16px' }} />
                Post Product
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                {user.role === 'ADMIN' ? (
                  <Shield style={{ width: '16px', height: '16px', color: '#c084fc' }} />
                ) : (
                  <UserIcon style={{ width: '16px', height: '16px', color: 'var(--accent-primary)' }} />
                )}
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</span>
                <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-success'}`}>
                  {user.role}
                </span>
              </div>

              <button className="btn btn-secondary btn-sm" onClick={onLogout} title="Log out">
                <LogOut style={{ width: '16px', height: '16px' }} />
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onOpenAuth}>
              <LogIn style={{ width: '18px', height: '18px' }} />
              Sign In / Register
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

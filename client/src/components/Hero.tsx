import React from 'react';
import type { Category } from '../types';
import { Search, ShoppingBag, ShieldCheck, Zap, Star } from 'lucide-react';

interface HeroProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalProductsCount: number;
}

export const Hero: React.FC<HeroProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalProductsCount,
}) => {
  return (
    <section style={{ padding: '40px 24px 20px', maxWidth: '1280px', margin: '0 auto' }}>
      {/* Banner */}
      <div className="glass-panel" style={{ padding: '40px 32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-20%', right: '-5%', width: '350px', height: '350px', background: 'var(--accent-gradient)', opacity: 0.15, filter: 'blur(70px)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '720px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 'var(--radius-full)', marginBottom: '16px', fontSize: '0.85rem', color: '#a5b4fc', fontWeight: 600 }}>
            <Zap style={{ width: '14px', height: '14px', color: '#fbbf24' }} />
            Verified Sellers & Secure Transactions
          </div>

          <h2 style={{ fontSize: '2.5rem', lineHeight: 1.15, marginBottom: '16px' }}>
            Discover & Trade Premium Products on <span className="gradient-text">NovaMart</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '28px', lineHeight: 1.6 }}>
            Browse curated marketplace listings from verified sellers. Shop with confidence using secure authentication, real-time reviews, and a seamless buying experience.
          </p>

          {/* Search Input Bar */}
          <div style={{ position: 'relative', maxWidth: '560px', marginBottom: '24px' }}>
            <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', width: '20px', height: '20px' }} />
            <input
              type="text"
              className="input-field"
              placeholder="Search products by title or description..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              style={{ paddingLeft: '48px', fontSize: '1rem', height: '52px' }}
            />
          </div>

          {/* Stats Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag style={{ color: 'var(--accent-primary)', width: '18px', height: '18px' }} />
              <span><strong style={{ color: '#fff' }}>{totalProductsCount}</strong> Products Available</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck style={{ color: '#34d399', width: '18px', height: '18px' }} />
              <span><strong style={{ color: '#fff' }}>Secure</strong> Authentication</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star style={{ color: '#fbbf24', width: '18px', height: '18px' }} />
              <span><strong style={{ color: '#fff' }}>Trusted</strong> Seller Reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills Selector */}
      <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '10px', overflowX: 'auto', paddingBottom: '8px' }}>
        <button
          className={`btn ${selectedCategoryId === '' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => onSelectCategory('')}
          style={{ borderRadius: 'var(--radius-full)', padding: '8px 18px' }}
        >
          All Categories
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`btn ${selectedCategoryId === cat.id ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => onSelectCategory(cat.id)}
            style={{ borderRadius: 'var(--radius-full)', padding: '8px 18px', whiteSpace: 'nowrap' }}
          >
            {cat.name}
            {cat._count?.products !== undefined && (
              <span style={{ fontSize: '0.75rem', opacity: 0.75, marginLeft: '4px' }}>
                ({cat._count.products})
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

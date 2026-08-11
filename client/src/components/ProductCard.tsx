import React from 'react';
import type { Product, User } from '../types';
import { Tag, User as UserIcon, MessageSquare, Trash2, Box, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  user: User | null;
  onSelect: (product: Product) => void;
  onDelete: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  user,
  onSelect,
  onDelete,
}) => {
  const canDelete =
    user && (user.role === 'ADMIN' || user.id === product.userId || user.id === product.seller?.id);

  return (
    <div className="glass-card animate-fade-in" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
      <div>
        {/* Category & Status Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
            <Tag style={{ width: '12px', height: '12px' }} />
            {product.category?.name || 'Uncategorized'}
          </span>

          <span className={`badge ${product.status === 'AVAILABLE' ? 'badge-success' : 'badge-warning'}`}>
            {product.status}
          </span>
        </div>

        {/* Title */}
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#fff' }}>
          {product.title}
        </h3>

        {/* Description */}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5, marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.description}
        </p>
      </div>

      <div>
        {/* Price & Stock */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px dashed var(--border-color)', borderBottom: '1px dashed var(--border-color)', marginBottom: '16px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>PRICE</span>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>STOCK</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Box style={{ width: '14px', height: '14px', color: 'var(--accent-primary)' }} />
              {product.stock} units
            </span>
          </div>
        </div>

        {/* Seller Info & Reviews Count */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <UserIcon style={{ width: '14px', height: '14px', color: 'var(--accent-primary)' }} />
            <span>{product.seller?.name || 'Seller'}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MessageSquare style={{ width: '14px', height: '14px', color: '#fbbf24' }} />
            <span>{product._count?.reviews || product.reviews?.length || 0} Reviews</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => onSelect(product)}>
            <Eye style={{ width: '16px', height: '16px' }} />
            View Details
          </button>

          {canDelete && (
            <button
              className="btn btn-danger btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Are you sure you want to soft-delete product "${product.title}"?`)) {
                  onDelete(product.id);
                }
              }}
              title="Soft delete product"
            >
              <Trash2 style={{ width: '16px', height: '16px' }} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

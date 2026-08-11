import React, { useState } from 'react';
import type { Category, ProductStatus } from '../types';
import { api } from '../api';
import { X, PlusCircle } from 'lucide-react';

interface CreateProductModalProps {
  categories: Category[];
  onClose: () => void;
  onSuccess: () => void;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const CreateProductModal: React.FC<CreateProductModalProps> = ({
  categories,
  onClose,
  onSuccess,
  onShowToast,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [stock, setStock] = useState<number | ''>('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [status, setStatus] = useState<ProductStatus>('AVAILABLE');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || price === '' || stock === '' || !categoryId) {
      onShowToast('Please fill out all required fields', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.products.create({
        title,
        description,
        price: Number(price),
        stock: Number(stock),
        categoryId,
        status,
      });

      if (res.success) {
        onShowToast('Product created successfully!', 'success');
        onSuccess();
        onClose();
      }
    } catch (err: any) {
      onShowToast(err.message || 'Failed to create product', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '540px', padding: '28px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlusCircle style={{ color: 'var(--accent-primary)', width: '22px', height: '22px' }} />
            Post New Product
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}>
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="input-label">Product Title *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Wireless Ergonomic Mouse"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label className="input-label">Category *</label>
              <select
                className="input-field"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id} style={{ background: '#111827' }}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="input-label">Status</label>
              <select
                className="input-field"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
              >
                <option value="AVAILABLE" style={{ background: '#111827' }}>AVAILABLE</option>
                <option value="OUT_OF_STOCK" style={{ background: '#111827' }}>OUT OF STOCK</option>
                <option value="DISCONTINUED" style={{ background: '#111827' }}>DISCONTINUED</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label className="input-label">Price ($) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="input-field"
                placeholder="49.99"
                value={price}
                onChange={(e) => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
                required
              />
            </div>

            <div>
              <label className="input-label">Stock Quantity *</label>
              <input
                type="number"
                min="0"
                className="input-field"
                placeholder="10"
                value={stock}
                onChange={(e) => setStock(e.target.value === '' ? '' : Number(e.target.value))}
                required
              />
            </div>
          </div>

          <div>
            <label className="input-label">Description *</label>
            <textarea
              className="input-field"
              placeholder="Detailed description of features, condition, specifications..."
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

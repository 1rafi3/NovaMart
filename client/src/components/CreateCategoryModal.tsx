import React, { useState } from 'react';
import { api } from '../api';
import { X, Layers } from 'lucide-react';

interface CreateCategoryModalProps {
  onClose: () => void;
  onSuccess: () => void;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const CreateCategoryModal: React.FC<CreateCategoryModalProps> = ({
  onClose,
  onSuccess,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      onShowToast('Category name is required', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.categories.create({
        name,
        description,
      });

      if (res.success) {
        onShowToast('Category created successfully!', 'success');
        onSuccess();
        onClose();
      }
    } catch (err: any) {
      onShowToast(err.message || 'Failed to create category', 'error');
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.3rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers style={{ color: '#c084fc', width: '22px', height: '22px' }} />
            Create Category (Admin)
          </h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}>
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label className="input-label">Category Name *</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. Books & Literature"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="input-label">Description (Optional)</label>
            <textarea
              className="input-field"
              placeholder="Brief summary of items in this category..."
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

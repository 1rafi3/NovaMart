import React, { useState, useEffect } from 'react';
import type { Product, Review, User } from '../types';
import { api } from '../api';
import { X, Star, Send, Trash2, Box, User as UserIcon } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  user: User | null;
  onClose: () => void;
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  user,
  onClose,
  onShowToast,
}) => {
  const [reviews, setReviews] = useState<Review[]>(product.reviews || []);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    fetchReviews();
  }, [product.id]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await api.reviews.getByProduct(product.id);
      if (res.success && res.data) {
        setReviews(res.data);
      }
    } catch (err: any) {
      console.error('Error loading reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onShowToast('Please sign in to post a review', 'error');
      return;
    }
    if (!comment.trim()) {
      onShowToast('Please enter a review comment', 'error');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.reviews.create({
        productId: product.id,
        rating,
        comment,
      });

      if (res.success && res.data) {
        onShowToast('Review submitted successfully!', 'success');
        setComment('');
        fetchReviews();
      }
    } catch (err: any) {
      onShowToast(err.message || 'Failed to submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm('Soft-delete this review?')) return;
    try {
      const res = await api.reviews.delete(reviewId);
      if (res.success) {
        onShowToast('Review soft-deleted', 'success');
        fetchReviews();
      }
    } catch (err: any) {
      onShowToast(err.message || 'Failed to delete review', 'error');
    }
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 'N/A';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: '720px', maxHeight: '90vh', overflowY: 'auto', padding: '28px' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <span className="badge badge-success" style={{ marginBottom: '8px' }}>
              {product.category?.name || 'Category'}
            </span>
            <h2 style={{ fontSize: '1.75rem', color: '#fff' }}>{product.title}</h2>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}>
            <X style={{ width: '20px', height: '20px' }} />
          </button>
        </div>

        {/* Product Details Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', background: 'rgba(0,0,0,0.25)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>PRICE</span>
            <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>${product.price.toFixed(2)}</span>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>STATUS & STOCK</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Box style={{ width: '16px', height: '16px', color: 'var(--accent-primary)' }} />
              {product.stock} units ({product.status})
            </span>
          </div>

          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'block' }}>AVERAGE RATING</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star style={{ width: '16px', height: '16px', fill: '#fbbf24' }} />
              {avgRating} / 5.0 ({reviews.length} reviews)
            </span>
          </div>
        </div>

        {/* Description */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '6px' }}>DESCRIPTION</h4>
          <p style={{ color: 'var(--text-main)', lineHeight: 1.6 }}>{product.description}</p>
        </div>

        {/* Seller Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '28px' }}>
          <UserIcon style={{ width: '18px', height: '18px', color: 'var(--accent-primary)' }} />
          <span style={{ fontSize: '0.88rem' }}>Seller: <strong>{product.seller?.name || 'Verified Seller'}</strong> ({product.seller?.email})</span>
        </div>

        {/* Reviews Section */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star style={{ width: '20px', height: '20px', color: '#fbbf24' }} />
            Customer Reviews ({reviews.length})
          </h3>

          {/* New Review Form */}
          {user ? (
            <form onSubmit={handleCreateReview} style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Leave a Review</h4>

              {/* Rating Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    style={{ width: '22px', height: '22px', cursor: 'pointer', color: star <= rating ? '#fbbf24' : 'var(--text-subtle)', fill: star <= rating ? '#fbbf24' : 'none' }}
                    onClick={() => setRating(star)}
                  />
                ))}
              </div>

              {/* Comment Field */}
              <textarea
                className="input-field"
                placeholder="Share your feedback about this product..."
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{ resize: 'vertical', marginBottom: '12px' }}
              />

              <button className="btn btn-primary btn-sm" type="submit" disabled={submitting}>
                <Send style={{ width: '14px', height: '14px' }} />
                {submitting ? 'Submitting...' : 'Post Review'}
              </button>
            </form>
          ) : (
            <div style={{ padding: '12px 16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: 'var(--radius-md)', marginBottom: '20px', fontSize: '0.88rem', color: '#a5b4fc' }}>
              💡 Sign in to submit a review for this product.
            </div>
          )}

          {/* Reviews List */}
          {loading ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p style={{ color: 'var(--text-subtle)', fontStyle: 'italic', fontSize: '0.9rem' }}>No reviews yet. Be the first to leave a review!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {reviews.map((rev) => (
                <div key={rev.id} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>{rev.user?.name || 'Reviewer'}</span>
                      <div style={{ display: 'flex', gap: '2px' }}>
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} style={{ width: '14px', height: '14px', color: s <= rev.rating ? '#fbbf24' : 'var(--text-subtle)', fill: s <= rev.rating ? '#fbbf24' : 'none' }} />
                        ))}
                      </div>
                    </div>

                    {user && (user.role === 'ADMIN' || user.id === rev.userId) && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteReview(rev.id)}
                        style={{ padding: '2px 6px', fontSize: '0.75rem' }}
                        title="Delete review"
                      >
                        <Trash2 style={{ width: '12px', height: '12px' }} />
                      </button>
                    )}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: 1.5 }}>{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

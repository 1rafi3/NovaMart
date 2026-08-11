import { useState, useEffect } from 'react';
import type { Category, Product, User } from './types';
import { api } from './api';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CreateProductModal } from './components/CreateProductModal';
import { CreateCategoryModal } from './components/CreateCategoryModal';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';
import { PackageX, RefreshCw } from 'lucide-react';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected items & modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showCreateProductModal, setShowCreateProductModal] = useState<boolean>(false);
  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState<boolean>(false);

  // Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    restoreUserSession();
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [selectedCategoryId, searchQuery]);

  const restoreUserSession = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) return;

    try {
      const res = await api.auth.getMe();
      if (res.success && res.data) {
        setUser(res.data);
      }
    } catch (err) {
      console.warn('Session expired or invalid, logging out.');
      localStorage.removeItem('auth_token');
      setUser(null);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await api.categories.getAll();
      if (res.success && res.data) {
        setCategories(res.data);
      }
    } catch (err: any) {
      console.error('Error loading categories:', err);
    }
  };

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await api.products.getAll({
        categoryId: selectedCategoryId || undefined,
        search: searchQuery || undefined,
      });
      if (res.success && res.data) {
        setProducts(res.data);
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = (token: string, userData: User) => {
    localStorage.setItem('auth_token', token);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setUser(null);
    showToast('Logged out successfully', 'success');
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const res = await api.products.delete(id);
      if (res.success) {
        showToast('Product soft-deleted successfully', 'success');
        loadProducts();
        loadCategories();
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to delete product', 'error');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <Navbar
        user={user}
        onOpenAuth={() => setShowAuthModal(true)}
        onOpenCreateProduct={() => {
          if (!user) {
            showToast('Please sign in to post a product', 'error');
            setShowAuthModal(true);
          } else {
            setShowCreateProductModal(true);
          }
        }}
        onOpenCreateCategory={() => setShowCreateCategoryModal(true)}
        onLogout={handleLogout}
      />

      {/* Hero Section */}
      <Hero
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalProductsCount={products.length}
      />

      {/* Main Content Product Grid */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '20px 24px 60px', width: '100%', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>
              {selectedCategoryId
                ? `${categories.find((c) => c.id === selectedCategoryId)?.name || 'Category'} Products`
                : 'All Available Products'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Explore high-quality products from verified sellers with instant availability
            </p>
          </div>

          <button className="btn btn-secondary btn-sm" onClick={loadProducts} title="Refresh catalog">
            <RefreshCw style={{ width: '16px', height: '16px' }} />
            Refresh
          </button>
        </div>

        {/* Loading / Empty / Grid */}
        {loading ? (
          <div style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.1rem' }}>Loading marketplace products from PostgreSQL...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center', maxWidth: '500px', margin: '40px auto' }}>
            <PackageX style={{ width: '48px', height: '48px', color: 'var(--text-subtle)', marginBottom: '16px' }} />
            <h4 style={{ fontSize: '1.2rem', marginBottom: '8px', color: '#fff' }}>No Active Products Found</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              {searchQuery ? `No matches found for "${searchQuery}".` : 'Be the first seller to post a product in this category!'}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => {
                if (!user) setShowAuthModal(true);
                else setShowCreateProductModal(true);
              }}
            >
              Post a Product Now
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                user={user}
                onSelect={setSelectedProduct}
                onDelete={handleDeleteProduct}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-glass)', padding: '24px', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} NovaMart Marketplace Inc. All rights reserved.
      </footer>

      {/* Modals */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          user={user}
          onClose={() => setSelectedProduct(null)}
          onShowToast={showToast}
        />
      )}

      {showCreateProductModal && (
        <CreateProductModal
          categories={categories}
          onClose={() => setShowCreateProductModal(false)}
          onSuccess={() => {
            loadProducts();
            loadCategories();
          }}
          onShowToast={showToast}
        />
      )}

      {showCreateCategoryModal && (
        <CreateCategoryModal
          onClose={() => setShowCreateCategoryModal(false)}
          onSuccess={loadCategories}
          onShowToast={showToast}
        />
      )}

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onShowToast={showToast}
        />
      )}

      {/* Toast Alert */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}

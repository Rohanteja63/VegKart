import { useState, useMemo } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPage from './pages/AuthPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import ProfilePage from './pages/ProfilePage';
import Header from './components/Header';
import ProductsSection from './components/ProductsSection';
import ProductModal from './components/ProductModal';
import CartSidebar from './components/CartSidebar';
import Filters from './components/Filters';

import { Product, ProductVariant, CartItem } from './types';
import { products } from './data/mockData';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: Product, variant: ProductVariant) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.product.id === product.id && item.variant.unit === variant.unit
      );

      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id && item.variant.unit === variant.unit
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { product, variant, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, variantUnit: string, change: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variant.unit === variantUnit
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantUnit: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.variant.unit === variantUnit)
      )
    );
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
    setIsCartOpen(false);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setCurrentPage('orders');
  };

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    switch (sortBy) {
      case 'popularity':
        filtered = [...filtered].sort((a, b) => {
          if (a.isBestSeller && !b.isBestSeller) return -1;
          if (!a.isBestSeller && b.isBestSeller) return 1;
          return 0;
        });
        break;
      case 'price-low':
        filtered = [...filtered].sort(
          (a, b) => a.variants[0].price - b.variants[0].price
        );
        break;
      case 'price-high':
        filtered = [...filtered].sort(
          (a, b) => b.variants[0].price - a.variants[0].price
        );
        break;
      default:
        break;
    }

    return filtered;
  }, [products, searchQuery, sortBy]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cartCount}
        onSearchChange={setSearchQuery}
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => setCurrentPage('profile')}
        onOrdersClick={() => setCurrentPage('orders')}
      />

      {currentPage === 'shop' && (
        <>
          <Filters
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <ProductsSection
            title={searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
            subtitle="Fresh vegetables from local farms"
            products={filteredProducts}
            onViewDetails={handleViewDetails}
          />
        </>
      )}

      {currentPage === 'cart' && (
        <CartPage
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage
          cartItems={cartItems}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {currentPage === 'orders' && <OrdersPage />}

      {currentPage === 'profile' && <ProfilePage />}

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SearchFilterBar from './components/SearchFilterBar';
import VegetableGrid from './components/VegetableGrid';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import JoinVegKart from './components/JoinVegKart';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'merchant' | 'customer'>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleMerchantLogin = () => {
    try {
      window.open("http://localhost:5175/", "_blank");
    } catch (error) {
      alert("Merchant dashboard is not running. Please start it.");
    }
  };

  const handleCustomerLogin = () => {
    try {
      window.open("http://localhost:5176/", "_blank");
    } catch (error) {
      alert("Customer dashboard is not running. Please start it.");
    }
  };

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleCloseModal = () => {
    setShowProductModal(false);
    setSelectedProduct(null);
  };

  const handleAddToCart = (product: any, selectedUnit: string, quantity: number = 1) => {
    if (!isLoggedIn) {
      alert('Please login first!');
      return;
    }

    const price = product.prices[selectedUnit];
    const newItem = {
      id: `${product.id}-${selectedUnit}`,
      name: product.name,
      image: product.image,
      unit: selectedUnit,
      price,
      quantity,
      total: price * quantity,
    };

    setCartItems(prev =>
      prev.some(item => item.id === newItem.id)
        ? prev.map(item =>
            item.id === newItem.id
              ? { ...item, quantity: item.quantity + quantity, total: (item.quantity + quantity) * price }
              : item
          )
        : [...prev, newItem]
    );

    alert(`✅ Added ${quantity} × ${product.name} (${selectedUnit}) to cart!`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        cartItemsCount={cartItems.length}
        onMerchantClick={handleMerchantLogin}
        onCustomerClick={handleCustomerLogin}
        isLoggedIn={isLoggedIn}
      />

      {currentView === 'home' && (
        <>
          <HeroSection
            onMerchantClick={handleMerchantLogin}
            onCustomerClick={handleCustomerLogin}
          />
          <SearchFilterBar />
          <VegetableGrid onViewProduct={handleViewProduct} />
          <WhyChooseUs />
          <HowItWorks />
          <JoinVegKart
            onMerchantClick={handleMerchantLogin}
            onCustomerClick={handleCustomerLogin}
          />
          <Footer />
        </>
      )}

      {showProductModal && selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={handleCloseModal}
          onAddToCart={handleAddToCart}
          isLoggedIn={isLoggedIn}
        />
      )}
    </div>
  );
}

export default App;

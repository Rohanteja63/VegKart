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
import MerchantAuth from './components/MerchantAuth';
import CustomerAuth from './components/CustomerAuth';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'merchant' | 'customer'>('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleViewProduct = (product: any) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleCloseModal = () => {
    setShowProductModal(false);
    setSelectedProduct(null);
  };

  const handleLoginRequired = () => {
    setShowProductModal(false);
    alert('Please login to add items to cart');
    setCurrentView('customer');
  };

  const handleMerchantLogin = () => {
    setCurrentView('merchant');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedProduct(null);
  };

  const handleCustomerLogin = () => {
    setCurrentView('customer');
  };

  const handleAddToCart = (product: any, selectedUnit: string, quantity: number = 1) => {
    if (!isLoggedIn) {
      handleLoginRequired();
      return;
    }

    const price = product.prices[selectedUnit];
    const cartItem = {
      id: `${product.id}-${selectedUnit}`,
      productId: product.id,
      name: product.name,
      image: product.image,
      unit: selectedUnit,
      price: price,
      quantity: quantity,
      total: price * quantity
    };

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === cartItem.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === cartItem.id
            ? { ...item, quantity: item.quantity + quantity, total: (item.quantity + quantity) * item.price }
            : item
        );
      } else {
        return [...prevItems, cartItem];
      }
    });

    alert(`Added ${quantity} x ${product.name} (${selectedUnit}) to cart!`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar cartItemsCount={cartItems.length} onMerchantClick={handleMerchantLogin} onCustomerClick={handleCustomerLogin} isLoggedIn={isLoggedIn} />
      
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
          onLoginRequired={handleLoginRequired}
        />
      )}
      
      {currentView === 'merchant' && (
        <MerchantAuth onBack={handleBackToHome} />
      )}

      {currentView === 'customer' && (
        <CustomerAuth onBack={handleBackToHome} />
      )}
    </div>
  );
}

export default App;
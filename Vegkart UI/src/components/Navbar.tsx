import React, { useState } from 'react';
import { Leaf, Menu, X, ShoppingCart, Store, User } from 'lucide-react';

interface NavbarProps {
  cartItemsCount?: number;
  onMerchantClick?: () => void;
  onCustomerClick?: () => void;
  isLoggedIn?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ cartItemsCount = 0, onMerchantClick, onCustomerClick, isLoggedIn = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-xl shadow-lg">
              <Leaf className="h-7 w-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                VegKart
              </span>
              <div className="text-xs text-green-600 font-medium -mt-1">
                Fresh & Organic
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-1">
              <a href="#" className="text-green-600 hover:text-green-700 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-green-50">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-green-50">
                About
              </a>
              <a href="#vegetables" className="text-gray-700 hover:text-green-600 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:bg-green-50">
                Shop Vegetables
              </a>
            </div>
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Cart */}
            <div className="relative">
              <button
                onClick={() => setShowCartDropdown(!showCartDropdown)}
                className="relative p-3 text-gray-700 hover:text-green-600 transition-all duration-200 hover:bg-green-50 rounded-xl"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemsCount}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {showCartDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 z-50">
                  {!isLoggedIn ? (
                    <div className="text-center py-8">
                      <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium mb-3">Your cart is empty</p>
                      <p className="text-sm text-gray-500 mb-4">Login to continue shopping</p>
                      <button
                        onClick={() => {
                          setShowCartDropdown(false);
                          onCustomerClick?.();
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                      >
                        Login Now
                      </button>
                    </div>
                  ) : cartItemsCount === 0 ? (
                    <div className="text-center py-8">
                      <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-600 font-medium">Your cart is empty</p>
                      <p className="text-sm text-gray-500">Start shopping to add items</p>
                    </div>
                  ) : (
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">{cartItemsCount} items in cart</p>
                      <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition-colors">
                        View Cart
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Merchant Button */}
            <button 
              onClick={onMerchantClick}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <Store className="h-4 w-4" />
              <span>Merchant</span>
            </button>
            
            {/* Customer Button */}
            <button 
              onClick={onCustomerClick}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <User className="h-4 w-4" />
              <span>Customer</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-600 p-2 rounded-lg hover:bg-green-50 transition-all duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-2 sm:px-3 bg-white border-t border-green-100">
              <a href="#" className="text-green-600 block px-4 py-3 text-base font-semibold rounded-lg bg-green-50">
                Home
              </a>
              <a href="#" className="text-gray-700 hover:text-green-600 block px-4 py-3 text-base font-semibold rounded-lg hover:bg-green-50 transition-colors">
                About
              </a>
              <a href="#vegetables" className="text-gray-700 hover:text-green-600 block px-4 py-3 text-base font-semibold rounded-lg hover:bg-green-50 transition-colors">
                Shop Vegetables
              </a>
              
              <div className="pt-4 pb-3 border-t border-green-100 space-y-3">
                {/* Mobile Cart */}
                <div className="px-2">
                  {!isLoggedIn ? (
                    <div className="text-center py-4 bg-gray-50 rounded-lg">
                      <ShoppingCart className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-2">Login to continue</p>
                    </div>
                  ) : (
                    <button className="w-full relative p-3 text-gray-700 hover:text-green-600 transition-colors rounded-xl hover:bg-green-50 flex items-center justify-center">
                      <ShoppingCart className="h-6 w-6" />
                      <span className="ml-2 font-semibold">Cart ({cartItemsCount})</span>
                      {cartItemsCount > 0 && (
                        <span className="ml-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                          {cartItemsCount}
                        </span>
                      )}
                    </button>
                  )}
                </div>
                
                {/* Mobile Buttons */}
                <div className="space-y-2 px-2">
                  <button 
                    onClick={onMerchantClick}
                    className="w-full flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl text-base font-semibold transition-colors"
                  >
                    <Store className="h-5 w-5" />
                    <span>Merchant Login</span>
                  </button>
                  <button 
                    onClick={onCustomerClick}
                    className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl text-base font-semibold transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span>Customer Login</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
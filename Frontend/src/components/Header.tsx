import React, { useState } from 'react';
import { Store, User, Leaf } from 'lucide-react';

export default function Header() {
  const [showCustomerLogin, setShowCustomerLogin] = useState(false);
  const [showMerchantLogin, setShowMerchantLogin] = useState(false);

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-3">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">VegKart</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium">Home</a>
              <a href="#" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium">About</a>
            </nav>

            {/* Login Buttons */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setShowMerchantLogin(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-all duration-200 flex items-center space-x-2"
              >
                <Store className="h-4 w-4" />
                <span>Merchant</span>
              </button>
              <button 
                onClick={() => setShowCustomerLogin(true)}
                className="bg-lime-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-lime-600 transition-all duration-200 flex items-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span>Customer</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Customer Login Modal */}
      {showCustomerLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-lime-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
              <p className="text-gray-600">Sign in to browse and order fresh vegetables</p>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  placeholder="rohantejagodhala@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-lime-500 text-white py-3 rounded-lg font-semibold hover:bg-lime-600 transition-colors duration-200"
              >
                Sign In & Start Shopping
              </button>
            </form>
            
            <div className="mt-6 text-center space-y-2">
              <a href="#" className="text-lime-600 hover:text-lime-700 text-sm">Forgot your password?</a>
              <p className="text-gray-600 text-sm">
                New customer? <a href="#" className="text-lime-600 hover:text-lime-700 font-medium">Create Account</a>
              </p>
            </div>
            
            <button
              onClick={() => setShowCustomerLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Merchant Login Modal */}
      {showMerchantLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Store className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Merchant Portal</h2>
              <p className="text-gray-600">Sign in to manage your store and track sales</p>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="rohantejagodhala@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
              >
                Sign In to Dashboard
              </button>
            </form>
            
            <div className="mt-6 text-center space-y-2">
              <a href="#" className="text-green-600 hover:text-green-700 text-sm">Forgot your password?</a>
              <p className="text-gray-600 text-sm">
                New to VegKart? <a href="#" className="text-green-600 hover:text-green-700 font-medium">Register as Merchant</a>
              </p>
            </div>
            
            <button
              onClick={() => setShowMerchantLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
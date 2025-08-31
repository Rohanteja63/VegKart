import React, { useState } from 'react';
import { Store, ShoppingCart, User } from 'lucide-react';

export default function JoinSection() {
  const [showCustomerLogin, setShowCustomerLogin] = useState(false);
  const [showMerchantLogin, setShowMerchantLogin] = useState(false);

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Join VegKart?</h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto leading-relaxed">
              Whether you're a farmer looking to sell your fresh produce or a customer seeking the best vegetables, VegKart is your perfect marketplace partner.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Merchant Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-lime-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Store className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">For Merchants</h3>
                <p className="text-green-100 leading-relaxed">
                  Start selling your fresh vegetables today. Reach thousands of customers and grow your business with VegKart.
                </p>
              </div>
              
              <button 
                onClick={() => setShowMerchantLogin(true)}
                className="w-full bg-lime-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-lime-600 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Become a Merchant</span>
                <Store className="h-5 w-5" />
              </button>
            </div>

            {/* Customer Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">For Customers</h3>
                <p className="text-green-100 leading-relaxed">
                  Browse and buy the freshest vegetables from local farmers. Quality guaranteed with fast delivery.
                </p>
              </div>
              
              <button 
                onClick={() => setShowCustomerLogin(true)}
                className="w-full bg-white text-green-600 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Start Shopping</span>
                <ShoppingCart className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Login Modal */}
      {showCustomerLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-lime-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to browse and order fresh vegetables</p>
            </div>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all duration-200"
                  placeholder="rohantejagodhala@gmail.com"
                  defaultValue="rohantejagodhala@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-lime-500 focus:border-transparent transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-lime-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-lime-600 transition-all duration-200 shadow-lg"
              >
                Sign In & Start Shopping
              </button>
            </form>
            
            <div className="mt-8 text-center space-y-3">
              <a href="#" className="text-lime-600 hover:text-lime-700 text-sm font-medium">Forgot your password?</a>
              <p className="text-gray-600 text-sm">
                New customer? <a href="#" className="text-lime-600 hover:text-lime-700 font-semibold">Create Account</a>
              </p>
            </div>
            
            <button
              onClick={() => setShowCustomerLogin(false)}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Merchant Login Modal */}
      {showMerchantLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Store className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Merchant Portal</h2>
              <p className="text-gray-600">Sign in to manage your store and track sales</p>
            </div>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="rohantejagodhala@gmail.com"
                  defaultValue="rohantejagodhala@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all duration-200 shadow-lg"
              >
                Sign In to Dashboard
              </button>
            </form>
            
            <div className="mt-8 text-center space-y-3">
              <a href="#" className="text-green-600 hover:text-green-700 text-sm font-medium">Forgot your password?</a>
              <p className="text-gray-600 text-sm">
                New to VegKart? <a href="#" className="text-green-600 hover:text-green-700 font-semibold">Register as Merchant</a>
              </p>
            </div>
            
            <button
              onClick={() => setShowMerchantLogin(false)}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all duration-200"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
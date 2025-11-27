import React from 'react';
import { Store, ShoppingCart, ArrowRight } from 'lucide-react';

interface JoinVegKartProps {
  onMerchantClick?: () => void;
  onCustomerClick?: () => void;
}

const JoinVegKart: React.FC<JoinVegKartProps> = ({ onMerchantClick, onCustomerClick }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ready to Join VegKart?
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Whether you're a farmer looking to sell your fresh produce or a customer seeking the
            best vegetables, VegKart is your perfect marketplace partner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Merchant Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl group hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <div className="relative h-96">
              <img
                src="/merchantimage.jpeg"
                alt="Farmer with fresh vegetables"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-3">
                  FARMER'S HARVEST
                </h3>
                <p className="text-white/90 text-lg mb-6">
                  Grow, manage & sell your produce efficiently
                </p>
                <button
                  onClick={onMerchantClick}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Customer Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl group hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <div className="relative h-96">
              <img
                src="/customerimage.jpeg"
                alt="Customer with fresh vegetables"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-3">
                  YOUR DELIVERY
                </h3>
                <p className="text-white/90 text-lg mb-6">
                  Fresh vegetables delivered to your doorstep
                </p>
                <button
                  onClick={onCustomerClick}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Start Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinVegKart;
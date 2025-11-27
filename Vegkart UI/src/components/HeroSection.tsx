import React from 'react';
import { ShoppingCart, Wheat, CheckCircle, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onMerchantClick?: () => void;
  onCustomerClick?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onMerchantClick, onCustomerClick }) => {
  const scrollToProducts = () => {
    const element = document.getElementById('vegetables');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative h-screen flex items-center justify-start 
                 bg-[url('/newBg.png')] bg-cover bg-center"
    >
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="max-w-3xl space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-2 rounded-full">
            <Wheat className="h-4 w-4 text-white" />
            <span className="text-white text-sm font-semibold">Direct from Farm to Table</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="block text-white">Fresh Vegetables,</span>
              <span className="text-green-400"> Fair Prices</span>
            </h1>

            <p className="text-lg sm:text-xl text-white leading-relaxed max-w-2xl">
              Connect directly with local farmers and merchants. Get the freshest produce at transparent prices while supporting your community.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onCustomerClick || scrollToProducts}
              className="inline-flex items-center justify-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-green-500/50 hover:scale-105"
            >
              <ShoppingCart className="h-6 w-6" />
              <span>Start Shopping</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <button
              onClick={onMerchantClick}
              className="inline-flex items-center justify-center space-x-3 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-white/50 hover:scale-105 border-2 border-white/50"
            >
              <Wheat className="h-6 w-6" />
              <span>Sell Your Produce</span>
            </button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-6 pt-6">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-white text-base font-semibold">No middlemen</span>
            </div>

            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-white text-base font-semibold">Fresh guarantee</span>
            </div>

            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-white text-base font-semibold">Fair pricing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import React from 'react';
import { Store, TrendingUp, Truck, DollarSign } from 'lucide-react';

const MerchantSection = () => {
  const benefits = [
    {
      icon: <Store className="h-8 w-8 text-green-600" />,
      title: "Easy Setup",
      description: "Start selling in minutes with our simple onboarding process."
    },
    {
      icon: <Truck className="h-8 w-8 text-green-600" />,
      title: "Logistics Support",
      description: "We handle delivery and logistics, you focus on growing."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Grow Sales",
      description: "Reach thousands of customers and increase your revenue."
    },
    {
      icon: <DollarSign className="h-8 w-8 text-green-600" />,
      title: "Better Prices",
      description: "Eliminate middlemen and get fair prices for your produce."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Grow Your Business with VegKart
            </h2>
            <p className="text-xl text-black-600 mb-8 leading-relaxed">
              Join hundreds of successful farmers and merchants selling fresh 
              vegetables directly to customers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-xl">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-black-600 text-sm">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Start Selling Today
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-3xl p-4">
              <img 
                src="/MerchantloginBg.jpeg"
                alt="Fresh vegetables for merchants"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-xl">
              <div className="text-2xl font-bold text-green-600">500+</div>
              <div className="text-sm text-gray-600">Active Merchants</div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-xl">
              <div className="text-2xl font-bold text-green-600">10k+</div>
              <div className="text-sm text-gray-600">Orders Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MerchantSection;
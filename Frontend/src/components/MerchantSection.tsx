import React from 'react';
import { Store, TrendingUp, DollarSign, Truck } from 'lucide-react';

const merchantBenefits = [
  {
    icon: Store,
    title: "Easy Setup",
    description: "Start selling in minutes with our simple onboarding process."
  },
  {
    icon: Truck,
    title: "Logistics Support",
    description: "We handle delivery and logistics, you focus on growing."
  },
  {
    icon: TrendingUp,
    title: "Grow Sales",
    description: "Reach thousands of customers and increase your revenue."
  },
  {
    icon: DollarSign,
    title: "Better Prices",
    description: "Eliminate middlemen and get fair prices for your produce."
  }
];

export default function MerchantSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Grow Your Business with VegKart
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join hundreds of successful farmers and merchants selling fresh vegetables directly to customers.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {merchantBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all duration-200 shadow-lg">
              Start Selling Today
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fresh vegetables for merchants"
              className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-green-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-lime-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
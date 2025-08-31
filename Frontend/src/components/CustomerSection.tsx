import React from 'react';
import { Leaf, Truck, Shield, Clock } from 'lucide-react';

const customerFeatures = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "Certified organic vegetables grown without harmful chemicals."
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Same-day delivery available in your area."
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Every product checked for freshness and quality."
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer service for your peace of mind."
  }
];

export default function CustomerSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fresh vegetables for customers"
              className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-lime-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-green-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Fresh Vegetables Delivered to Your Door
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Shop from local farmers and enjoy the freshest, organic vegetables with guaranteed quality and fast delivery.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {customerFeatures.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-lime-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-lime-600 transition-all duration-200 shadow-lg">
              Start Shopping Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
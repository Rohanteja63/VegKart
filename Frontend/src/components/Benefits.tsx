import React from 'react';
import { Leaf, Truck, Shield, Clock, MapPin, CreditCard } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "All vegetables are certified organic and grown without harmful pesticides."
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Same-day delivery available. Fresh vegetables delivered to your doorstep."
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Every product goes through strict quality checks before reaching you."
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your queries and concerns."
  },
  {
    icon: MapPin,
    title: "Local Sourcing",
    description: "Supporting local farmers and reducing carbon footprint through local sourcing."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-level security for safe transactions."
  }
];

export default function Benefits() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Why Choose VegKart?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're committed to bringing you the freshest, highest quality vegetables while supporting local farmers and sustainable agriculture.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="h-8 w-8 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
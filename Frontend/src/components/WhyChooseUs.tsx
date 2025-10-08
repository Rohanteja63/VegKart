import React from 'react';
import {
  Leaf,
  TrendingDown,
  Truck,
  Shield,
  Heart,
  Users
} from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Leaf className="h-7 w-7" />,
      title: "100% Fresh & Organic",
      description: "Directly sourced from certified organic farms, ensuring premium quality produce every time.",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: <TrendingDown className="h-7 w-7" />,
      title: "Fair & Transparent Pricing",
      description: "No hidden costs or middlemen markup. See exactly where your money goes.",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: <Truck className="h-7 w-7" />,
      title: "Fast Doorstep Delivery",
      description: "Same-day delivery options available. Get farm-fresh vegetables at your doorstep quickly.",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      icon: <Shield className="h-7 w-7" />,
      title: "Quality Guaranteed",
      description: "100% satisfaction guaranteed. If you're not happy, we'll make it right.",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: <Heart className="h-7 w-7" />,
      title: "Support Local Farmers",
      description: "Every purchase directly supports local farming communities and sustainable agriculture.",
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    },
    {
      icon: <Users className="h-7 w-7" />,
      title: "Community Driven",
      description: "Join thousands of happy customers building a healthier, more sustainable food system.",
      bgColor: "bg-teal-50",
      iconColor: "text-teal-600"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Why Choose VegKart?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to bringing you the freshest, highest quality vegetables
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-5`}>
                <div className={feature.iconColor}>
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

import React from 'react';
import { Upload, DollarSign, ShoppingBag } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <Upload className="h-7 w-7" />,
      title: "Farmers Upload",
      description: "Farmers upload fresh vegetables with images, set prices per unit, and manage stock in real-time",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      number: "02",
      icon: <DollarSign className="h-7 w-7" />,
      title: "Set Your Price",
      description: "Customizable pricing per unit, transparent cost structure, and fair compensation for farmers",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      number: "03",
      icon: <ShoppingBag className="h-7 w-7" />,
      title: "Customers Order",
      description: "Browse available vegetables, check real-time stock, and order fresh produce directly from farmers",
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A simple three-step process connecting farmers with customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              {/* Large Number Background */}
              <div className="absolute top-6 right-6 text-8xl font-bold text-gray-100 select-none">
                {step.number}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className={`${step.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                  <div className={step.iconColor}>
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

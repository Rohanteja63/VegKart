import React from 'react';

const categories = [
  {
    id: 1,
    name: "Leafy Greens",
    count: "25+ items",
    image: "https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=500",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    id: 2,
    name: "Root Vegetables",
    count: "18+ items",
    image: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=500",
    gradient: "from-orange-500 to-red-500"
  },
  {
    id: 3,
    name: "Seasonal Fruits",
    count: "30+ items",
    image: "https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=500",
    gradient: "from-red-500 to-pink-500"
  },
  {
    id: 4,
    name: "Herbs & Spices",
    count: "15+ items",
    image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=500",
    gradient: "from-emerald-500 to-teal-600"
  }
];

export default function Categories() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Explore our wide range of fresh produce, carefully categorized for your convenience
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="relative group cursor-pointer overflow-hidden rounded-3xl h-80 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3"
            >
              {/* Background Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-70 group-hover:opacity-80 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                <h3 className="text-2xl font-bold mb-2 transform group-hover:translate-y-0 transition-transform duration-300">{category.name}</h3>
                <p className="text-lg opacity-90 transform group-hover:translate-y-0 transition-transform duration-300">{category.count}</p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
                    Shop Now →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
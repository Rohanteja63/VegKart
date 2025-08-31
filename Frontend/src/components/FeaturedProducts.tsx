import React from 'react';
import { Star, Plus, Heart } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Organic Spinach",
    price: "₹45",
    originalPrice: "₹60",
    rating: 4.8,
    reviews: 124,
    image: "https://images.pexels.com/photos/2325843/pexels-photo-2325843.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Bestseller",
    badgeColor: "bg-red-500"
  },
  {
    id: 2,
    name: "Fresh Tomatoes",
    price: "₹35",
    originalPrice: "₹45",
    rating: 4.9,
    reviews: 89,
    image: "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Farm Fresh",
    badgeColor: "bg-green-500"
  },
  {
    id: 3,
    name: "Bell Peppers",
    price: "₹80",
    originalPrice: "₹100",
    rating: 4.7,
    reviews: 156,
    image: "https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Organic",
    badgeColor: "bg-emerald-500"
  },
  {
    id: 4,
    name: "Fresh Broccoli",
    price: "₹90",
    originalPrice: "₹110",
    rating: 4.6,
    reviews: 73,
    image: "https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Premium",
    badgeColor: "bg-purple-500"
  },
  {
    id: 5,
    name: "Organic Carrots",
    price: "₹55",
    originalPrice: "₹70",
    rating: 4.8,
    reviews: 92,
    image: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Local",
    badgeColor: "bg-orange-500"
  },
  {
    id: 6,
    name: "Fresh Lettuce",
    price: "₹40",
    originalPrice: "₹55",
    rating: 4.5,
    reviews: 67,
    image: "https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=400",
    badge: "Crispy",
    badgeColor: "bg-lime-500"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Featured Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Handpicked fresh vegetables from our trusted local farmers, delivered with love and care
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 overflow-hidden group border border-gray-100"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className={`${product.badgeColor} text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg`}>
                    {product.badge}
                  </span>
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-50 shadow-lg">
                  <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                </button>
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-green-700 shadow-lg">
                  <Plus className="h-6 w-6 text-white" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700 ml-1">{product.rating}</span>
                    <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-green-600">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                  </div>
                  <button className="bg-green-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="border-2 border-green-600 text-green-600 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-green-600 hover:text-white transition-all duration-300 shadow-lg">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
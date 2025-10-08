import React from 'react';
import { Eye } from 'lucide-react';

interface VegetableGridProps {
  onViewProduct: (product: any) => void;
}

const VegetableGrid: React.FC<VegetableGridProps> = ({ onViewProduct }) => {
  const vegetables = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Fresh, juicy tomatoes perfect for cooking and salads. Locally sourced from organic farms.',
      prices: {
        '250g': 25,
        '500g': 45,
        '1kg': 80
      },
      stockCount: 50,
      isOrganic: true,
      isFresh: true
    },
    {
      id: 2,
      name: 'Fresh Carrots',
      image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Sweet, crunchy carrots packed with beta-carotene. Great for snacking and cooking.',
      prices: {
        '250g': 20,
        '500g': 35,
        '1kg': 60
      },
      stockCount: 30,
      isOrganic: true,
      isFresh: true
    },
    {
      id: 3,
      name: 'Fresh Broccoli',
      image: 'https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Fresh broccoli florets rich in vitamins and minerals. Perfect for healthy meals.',
      prices: {
        '1 piece': 120,
        '2 pieces': 220,
        '3 pieces': 300
      },
      stockCount: 75,
      isOrganic: false,
      isFresh: true
    },
    {
      id: 4,
      name: 'Green Bell Peppers',
      image: 'https://images.pexels.com/photos/89235/pexels-photo-89235.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Colorful bell peppers with a sweet, crisp taste. Great for stir-fries and salads.',
      prices: {
        '250g': 30,
        '500g': 55,
        '1kg': 100
      },
      stockCount: 40,
      isOrganic: true,
      isFresh: true
    },
    {
      id: 5,
      name: 'Fresh Spinach',
      image: 'https://images.pexels.com/photos/2328263/pexels-photo-2328263.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Fresh, crisp spinach leaves perfect for salads and cooking. Rich in iron and vitamins.',
      prices: {
        '250g': 25,
        '500g': 45,
        '1kg': 80
      },
      stockCount: 25,
      isOrganic: true,
      isFresh: false
    },
    {
      id: 6,
      name: 'Purple Eggplant',
      image: 'https://images.pexels.com/photos/4033327/pexels-photo-4033327.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=2',
      description: 'Premium eggplants perfect for grilling and curries. Fresh from local farms.',
      prices: {
        '250g': 35,
        '500g': 65,
        '1kg': 120
      },
      stockCount: 35,
      isOrganic: false,
      isFresh: true
    }
  ];

  return (
    <section id="vegetables" className="py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">
            Fresh Vegetables Delivered
          </h2>
          <p className="text-lg text-green-600 max-w-3xl mx-auto">
            Browse our selection of farm-fresh vegetables and get them delivered to your doorstep
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vegetables.map((vegetable) => (
            <div
              key={vegetable.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative">
                <img
                  src={vegetable.image}
                  alt={vegetable.name}
                  className="w-full h-48 object-cover"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {vegetable.isOrganic && (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Organic
                    </span>
                  )}
                  {vegetable.isFresh && (
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Fresh
                    </span>
                  )}
                </div>

                {/* Stock Badge */}
                <div className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  In Stock ({vegetable.stockCount})
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Product Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {vegetable.name}
                </h3>

                {/* Pricing */}
                <div className="space-y-2 mb-4">
                  {Object.entries(vegetable.prices).map(([weight, price]) => (
                    <div key={weight} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{weight}</span>
                      <span className="font-semibold text-green-600">₹{price}</span>
                    </div>
                  ))}
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => onViewProduct(vegetable)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <Eye className="h-4 w-4" />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200">
            Load More Vegetables
          </button>
        </div>
      </div>
    </section>
  );
};

export default VegetableGrid;
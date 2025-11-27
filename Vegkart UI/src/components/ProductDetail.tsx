import React, { useState } from 'react';
import { ArrowLeft, Check, ShoppingCart, ChevronDown } from 'lucide-react';

interface ProductDetailProps {
  product: {
    id: number;
    name: string;
    image: string;
    description: string;
    prices: { [key: string]: number };
    stockCount: number;
  };
  onBack: () => void;
  onAddToCart: (product: any, selectedUnit: string, quantity: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [selectedUnit, setSelectedUnit] = useState('500g');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const getCurrentPrice = () => {
    return product.prices[selectedUnit] || 0;
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedUnit, quantity);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg">Back to Products</span>
          </button>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Product Image */}
          <div className="bg-gray-50 rounded-2xl p-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 md:h-56 object-cover rounded-xl shadow-sm"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            {/* Product Name */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Description */}
            <p className="text-base text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Unit Selection */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-gray-900">Select Unit</h3>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-white border-2 border-gray-300 rounded-lg px-3 py-2 text-left flex items-center justify-between text-sm focus:outline-none focus:border-green-500 transition-colors hover:border-gray-400"
                >
                  <span>{selectedUnit} - ₹{getCurrentPrice()}</span>
                  <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {Object.entries(product.prices).map(([unit, price]) => (
                      <button
                        key={unit}
                        onClick={() => {
                          setSelectedUnit(unit);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors text-sm ${
                          selectedUnit === unit ? 'bg-blue-500 text-white hover:bg-blue-600' : ''
                        }`}
                      >
                        {unit} - ₹{price}
                      </button>
                    ))}
                    <button
                      onClick={() => setIsDropdownOpen(false)}
                      className="w-full px-3 py-2 text-left hover:bg-gray-50 last:rounded-b-lg transition-colors text-gray-600 text-sm"
                    >
                      Custom Weight
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-gray-900">Quantity</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center text-base font-semibold hover:border-green-500 transition-colors"
                >
                  -
                </button>
                <span className="text-base font-semibold w-10 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center text-base font-semibold hover:border-green-500 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2 text-green-600">
              <Check className="h-5 w-5" />
              <span className="text-sm">In Stock ({product.stockCount} units available)</span>
            </div>

            {/* Price */}
            <div className="space-y-0">
              <div className="text-2xl font-bold text-green-600">
                ₹{getCurrentPrice() * quantity}
                <span className="text-sm text-gray-500 font-normal ml-2">
                  / {quantity} x {selectedUnit}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAddToCart}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-base font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
            >
              <ShoppingCart className="h-6 w-6" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
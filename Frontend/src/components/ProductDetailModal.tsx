import React, { useState } from 'react';
import { X, Check, ShoppingCart, ChevronDown, Plus } from 'lucide-react';

interface ProductDetailModalProps {
  product: {
    id: number;
    name: string;
    image: string;
    description: string;
    prices: { [key: string]: number };
    stockCount: number;
    isOrganic?: boolean;
    isFresh?: boolean;
  };
  onClose: () => void;
  onAddToCart: (product: any, selectedUnit: string, quantity: number) => void;
  isLoggedIn: boolean;
  onLoginRequired: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isLoggedIn,
  onLoginRequired
}) => {
  const [selectedUnit, setSelectedUnit] = useState(Object.keys(product.prices)[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getCurrentPrice = () => {
    return product.prices[selectedUnit] || 0;
  };

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      onLoginRequired();
      return;
    }
    onAddToCart(product, selectedUnit, 1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
        >
          <X className="h-6 w-6 text-gray-600" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
          {/* Left Side - Image */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-96 object-cover rounded-2xl"
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
              {product.isOrganic && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Organic
                </span>
              )}
              {product.isFresh && (
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Fresh
                </span>
              )}
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="space-y-5">
            {/* Product Name */}
            <h2 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="flex items-center space-x-2 text-green-600">
              <Check className="h-5 w-5" />
              <span className="text-sm font-medium">
                In Stock ({product.stockCount} units available)
              </span>
            </div>

            {/* Select Unit */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-gray-900">Select Unit</h3>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3 text-left flex items-center justify-between hover:border-green-500 transition-colors"
                >
                  <span className="font-medium">
                    {selectedUnit} - ₹{getCurrentPrice()}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-400 transition-transform ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden">
                    {Object.entries(product.prices).map(([unit, price]) => (
                      <button
                        key={unit}
                        onClick={() => {
                          setSelectedUnit(unit);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                          selectedUnit === unit
                            ? 'bg-green-50 text-green-700 font-semibold'
                            : 'text-gray-700'
                        }`}
                      >
                        {unit} - ₹{price}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Price Display */}
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <div className="text-sm text-green-700 mb-1">Total Price</div>
              <div className="text-3xl font-bold text-green-600">
                ₹{getCurrentPrice()}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Plus className="h-6 w-6" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;

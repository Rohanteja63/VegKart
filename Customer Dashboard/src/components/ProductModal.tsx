import { X, Plus, Check } from 'lucide-react';
import { useState } from 'react';
import { Product, ProductVariant } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export default function ProductModal({ product, isOpen, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (selectedVariant) {
      onAddToCart(product, selectedVariant);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 1000);
    }
  };

  const handleClose = () => {
    setSelectedVariant(null);
    setShowSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
          <div className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.isOrganic && (
                <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  Organic
                </span>
              )}
              {product.isFresh && (
                <span className="bg-orange-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  Fresh
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              {product.name}
            </h2>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mb-6">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-600">
                In Stock ({product.stock} units available)
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Select Unit
              </h3>

              <div className="space-y-2">
                {product.variants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedVariant(variant)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition ${
                      selectedVariant?.unit === variant.unit
                        ? 'border-green-600 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <span className="font-medium text-gray-700">
                      {variant.unit}
                    </span>
                    <span className="text-lg font-bold text-green-600">
                      ₹{variant.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant || showSuccess}
              className={`w-full py-4 rounded-xl font-semibold transition flex items-center justify-center gap-2 shadow-lg ${
                showSuccess
                  ? 'bg-green-600 text-white'
                  : selectedVariant
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {showSuccess ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl mb-1">🚚</div>
                  <div className="text-xs text-gray-600">Free Delivery</div>
                </div>
                <div>
                  <div className="text-2xl mb-1">🌱</div>
                  <div className="text-xs text-gray-600">100% Organic</div>
                </div>
                <div>
                  <div className="text-2xl mb-1">✨</div>
                  <div className="text-xs text-gray-600">Farm Fresh</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

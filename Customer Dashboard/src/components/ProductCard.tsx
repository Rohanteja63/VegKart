import { Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {product.isOrganic && (
            <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Organic
            </span>
          )}
          {product.isFresh && (
            <span className="bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Fresh
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3">
          <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            In Stock ({product.stock})
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-3">
          {product.name}
        </h3>

        <div className="space-y-2 mb-4">
          {product.variants.map((variant, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{variant.unit}</span>
              <span className="font-semibold text-green-600">₹{variant.price}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => onViewDetails(product)}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <Eye className="w-4 h-4" />
          <span>View Details</span>
        </button>
      </div>
    </div>
  );
}

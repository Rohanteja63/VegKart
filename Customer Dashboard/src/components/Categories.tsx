import { Category } from '../types';

interface CategoriesProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

export default function Categories({ categories, selectedCategory, onCategorySelect }: CategoriesProps) {
  return (
    <section className="py-12 bg-white" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Shop by Category
          </h2>
          <p className="text-gray-600">
            Explore our wide range of fresh produce
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <button
            onClick={() => onCategorySelect('all')}
            className={`flex-shrink-0 flex flex-col items-center gap-3 p-6 rounded-2xl transition hover:shadow-lg ${
              selectedCategory === 'all'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="text-4xl">🛍️</div>
            <div className="text-center">
              <div className="font-semibold">All Products</div>
              <div className={`text-sm ${selectedCategory === 'all' ? 'text-green-100' : 'text-gray-500'}`}>
                View Everything
              </div>
            </div>
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.name)}
              className={`flex-shrink-0 flex flex-col items-center gap-3 p-6 rounded-2xl transition hover:shadow-lg ${
                selectedCategory === category.name
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="text-4xl">{category.icon}</div>
              <div className="text-center">
                <div className="font-semibold whitespace-nowrap">{category.name}</div>
                <div className={`text-sm ${selectedCategory === category.name ? 'text-green-100' : 'text-gray-500'}`}>
                  {category.count} items
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Search, ShoppingCart, User, Leaf, Home, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onProfileClick: () => void;
  onOrdersClick: () => void;
}

export default function Header({ cartCount, onSearchChange, onCartClick, onProfileClick, onOrdersClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange(query);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 gap-6">
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Veg kart</h1>
                <p className="text-xs text-green-600">Farm to Table</p>
              </div>
            </div>

            <div className="hidden md:flex items-center flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search fresh vegetables..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
                <Home className="w-5 h-5" />
                <span>Shop</span>
              </button>

              <button
                onClick={onOrdersClick}
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-green-600 font-medium transition"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Orders</span>
              </button>

              <div className="flex items-center gap-3 border-l border-gray-200 pl-4">
                <button
                  onClick={onCartClick}
                  className="relative p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-700" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={onProfileClick}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <User className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:hidden pb-3 border-t border-gray-100 pt-3">
            <div className="relative mb-3">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search fresh vegetables..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
              />
            </div>
          </div>
        </div>
      </header>

      <section
  className="relative flex flex-col items-center justify-center text-center py-14 md:py-16 px-6 overflow-hidden min-h-[20vh]"
  style={{
    backgroundImage: "url('/Vegetables%20bg.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Overlay for better contrast */}
  <div className="absolute inset-0 bg-black/40 backdrop-brightness-90"></div>

  {/* Content */}
  <div className="relative z-10 max-w-3xl">
    <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
      Shop Fresh, Organic Vegetables at{" "}
      <span className="text-green-300">VegKart</span>
    </h2>

    <p className="mt-4 text-lg md:text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-md">
      Handpicked farm-fresh produce delivered straight to your doorstep 🌿
    </p>

    <button className="mt-8 px-6 py-3 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-full shadow-lg transition-transform transform hover:scale-105">
      Shop Now
    </button>
  </div>
</section>







    </>
  );
}

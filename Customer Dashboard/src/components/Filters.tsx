import { SlidersHorizontal, Leaf, Sparkles } from "lucide-react";

interface FiltersProps {
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export default function Filters({ sortBy, onSortChange }: FiltersProps) {
  return (
    <section
      className="
        sticky top-0 z-40 
        backdrop-blur-md bg-white/80 
        border-b border-gray-200 
        shadow-sm transition-all duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
          
          {/* Left: Filters */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-gray-800 text-base md:text-lg">
                Filters & Sort
              </h3>
            </div>

            {/* Filter buttons */}
            <div className="hidden md:flex items-center gap-3 border-l border-gray-200 pl-5">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 hover:bg-green-100 text-green-700 font-medium text-sm transition shadow-sm hover:shadow-md border border-green-200">
                <Leaf className="w-4 h-4" />
                <span>Organic</span>
              </button>

              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-700 font-medium text-sm transition shadow-sm hover:shadow-md border border-orange-200">
                <Sparkles className="w-4 h-4" />
                <span>Fresh</span>
              </button>
            </div>
          </div>

          {/* Right: Sort buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "popularity", label: "Featured" },
              { id: "price-low", label: "Price: Low to High" },
              { id: "price-high", label: "Price: High to Low" },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => onSortChange(option.id)}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
                  sortBy === option.id
                    ? "bg-green-600 text-white shadow-md scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


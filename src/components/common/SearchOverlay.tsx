import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigateToProduct, addToCart } = useShop();
  const [searchTerm, setSearchTerm] = useState('');

  const popularSearches = ['নকশি পিঠা', 'পাটিসাপটা', 'আমের আচার', 'স্পেশাল কম্বো', 'চানাচুর'];

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase().trim();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchTerm]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF5EF] w-full max-w-3xl mx-auto shadow-2xl rounded-b-2xl md:rounded-2xl md:mt-10 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Search Header */}
        <div className="p-4 bg-white border-b border-[#E8DCCB] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#DC5200] shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="আজ কী খুঁজছেন? (পিঠা, কম্বো, আচার...)"
            className="w-full bg-transparent text-[#1E1E24] text-base font-medium placeholder-gray-400 focus:outline-none"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition cursor-pointer"
            aria-label="বন্ধ করুন"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Search Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {!searchTerm.trim() ? (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                জনপ্রিয় অনুসন্ধাসমূহ
              </p>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchTerm(term)}
                    className="px-3.5 py-2 rounded-xl bg-white border border-[#E8DCCB] text-sm text-gray-700 hover:border-[#DC5200] hover:text-[#DC5200] transition cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{term}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                খুঁজে পাওয়া পণ্য ({filteredProducts.length}টি)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-[#E8DCCB] rounded-2xl p-3 flex items-center gap-3 hover:border-[#DC5200] transition group cursor-pointer"
                    onClick={() => {
                      navigateToProduct(product.slug);
                      setIsSearchOpen(false);
                    }}
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-gray-100"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-[#DC5200] bg-[#FFF2EB] px-2 py-0.5 rounded-full">
                        {product.category}
                      </span>
                      <h4 className="text-sm font-bold text-[#1E1E24] truncate group-hover:text-[#DC5200] transition mt-1">
                        {product.name}
                      </h4>
                      <p className="text-xs font-bold text-[#1E1E24] mt-0.5">
                        ৳ {product.basePrice}{' '}
                        {product.compareAtPrice && (
                          <span className="text-gray-400 line-through text-[11px] font-normal ml-1">
                            ৳ {product.compareAtPrice}
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="p-2.5 rounded-xl bg-[#FFF2EB] text-[#DC5200] hover:bg-[#DC5200] hover:text-white transition cursor-pointer shrink-0"
                      title="কার্টে যোগ করুন"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-amber-100 text-[#DC5200] rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#1E1E24]">কোনো পণ্য পাওয়া যায়নি</h3>
              <p className="text-sm text-gray-500 mt-1">
                দুঃখিত, "{searchTerm}" নামের কোনো পণ্য খুঁজে পাওয়া যায়নি।
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

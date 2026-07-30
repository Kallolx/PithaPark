import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products";
import { categories } from "../data/categories";
import { ProductCard } from "../components/product/ProductCard";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Check,
} from "lucide-react";

const PAGE_SIZE = 8;

const MAX_PRICE = 5100;
const MIN_PRICE = 400;

const sortOptions = [
  { value: "popular", label: "জনপ্রিয়তা" },
  { value: "price-low", label: "দাম: কম থেকে বেশি" },
  { value: "price-high", label: "দাম: বেশি থেকে কম" },
  { value: "discount", label: "সর্বোচ্চ ছাড়" },
];

const countBySlug = products.reduce<Record<string, number>>((acc, p) => {
  acc[p.categorySlug] = (acc[p.categorySlug] || 0) + 1;
  return acc;
}, {});

interface FilterContentProps {
  selectedCategory: string;
  setSelectedCategory: (s: string) => void;
  maxPrice: number;
  setMaxPrice: (n: number) => void;
  onReset: () => void;
  onApply?: () => void;
  isDrawer?: boolean;
}

const FilterContent: React.FC<FilterContentProps> = ({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  onReset,
  onApply,
  isDrawer = false,
}) => {
  const hasActiveFilters = selectedCategory !== "all" || maxPrice < MAX_PRICE;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#DC5200]" />
          <span className="font-bold text-sm text-[#1E1E24]">ফিল্টার</span>
          {hasActiveFilters && (
            <span className="text-[10px] bg-[#DC5200] text-white rounded-full w-4 h-4 flex items-center justify-center font-bold">
              !
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#DC5200] transition"
          >
            <RotateCcw className="w-3 h-3" />
            রিসেট
          </button>
        )}
      </div>

      <div className="mb-6">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          ক্যাটাগরি
        </p>
        <div className="space-y-1">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#DC5200]/10 text-[#DC5200] font-semibold"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span>সব পণ্য</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{products.length}</span>
              {selectedCategory === "all" && (
                <Check className="w-3.5 h-3.5 text-[#DC5200]" />
              )}
            </div>
          </button>
          {categories.map((cat) => {
            const count = countBySlug[cat.slug] || 0;
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition cursor-pointer ${
                  isActive
                    ? "bg-[#DC5200]/10 text-[#DC5200] font-semibold"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>{cat.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{count}</span>
                  {isActive && <Check className="w-3.5 h-3.5 text-[#DC5200]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">
          মূল্য সীমা
        </p>
        <div className="px-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-500">৳ {MIN_PRICE}</span>
            <span className="text-sm font-bold text-[#DC5200]">
              ৳ {maxPrice.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            step={100}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full cursor-pointer"
            style={{ accentColor: "#DC5200" }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-gray-400">সর্বনিম্ন</span>
            <span className="text-[10px] text-gray-400">সর্বোচ্চ</span>
          </div>
        </div>
      </div>

      {isDrawer && onApply && (
        <div className="mt-auto pt-4 border-t border-gray-100">
          <button
            onClick={onApply}
            className="w-full py-3.5 bg-[#DC5200] text-white font-bold text-sm rounded-xl cursor-pointer hover:bg-[#B84300] transition"
          >
            ফলাফল দেখুন
          </button>
        </div>
      )}
    </div>
  );
};

export const ProductsPage: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useShop();
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [sortBy, setSortBy] = useState<string>("popular");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [page, setPage] = useState(1);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPage(1);
  }, [selectedCategory, maxPrice, sortBy]);

  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }
    list = list.filter((p) => p.basePrice <= maxPrice);
    if (sortBy === "price-low") list.sort((a, b) => a.basePrice - b.basePrice);
    else if (sortBy === "price-high")
      list.sort((a, b) => b.basePrice - a.basePrice);
    else if (sortBy === "discount") {
      list.sort(
        (a, b) =>
          (b.compareAtPrice ? b.compareAtPrice - b.basePrice : 0) -
          (a.compareAtPrice ? a.compareAtPrice - a.basePrice : 0),
      );
    }
    return list;
  }, [selectedCategory, maxPrice, sortBy]);

  const visibleProducts = filteredProducts.slice(0, page * PAGE_SIZE);
  const hasMore = page * PAGE_SIZE < filteredProducts.length;

  const loadMore = useCallback(() => {
    if (hasMore) setPage((p) => p + 1);
  }, [hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 },
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  const handleReset = () => {
    setSelectedCategory("all");
    setMaxPrice(MAX_PRICE);
  };

  const categoryTitle =
    selectedCategory === "all"
      ? "সকল পণ্য"
      : categories.find((c) => c.slug === selectedCategory)?.name || "সকল পণ্য";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="hidden sm:flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">পণ্যসমূহ</p>
              <h1 className="text-xl sm:text-2xl font-black text-[#1E1E24]">
                {categoryTitle}
              </h1>
            </div>
            <p className="text-sm text-gray-400 shrink-0">
              <span className="font-bold text-[#DC5200]">
                {filteredProducts.length}
              </span>
              টি পণ্য
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mt-0 sm:mt-4 pb-0.5">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer border ${
                selectedCategory === "all"
                  ? "bg-[#DC5200] text-white border-[#DC5200]"
                  : "bg-white border-gray-200 text-gray-600 hover:border-[#DC5200] hover:text-[#DC5200]"
              }`}
            >
              সব ({products.length})
            </button>
            {categories.map((cat) => {
              const count = countBySlug[cat.slug] || 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer border ${
                    selectedCategory === cat.slug
                      ? "bg-[#DC5200] text-white border-[#DC5200]"
                      : "bg-white border-gray-200 text-gray-600 hover:border-[#DC5200] hover:text-[#DC5200]"
                  }`}
                >
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt=""
                      className="w-6 h-6 rounded-full object-cover border border-white shrink-0"
                    />
                  )}
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-20">
        <div className="flex gap-6">
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="bg-white rounded-2xl p-5 shadow-sm sticky top-24">
              <FilterContent
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                onReset={handleReset}
              />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4 gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFilterDrawerOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 shadow-sm cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  ফিল্টার
                </button>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-xl pl-3.5 pr-8 py-2 text-xs font-semibold text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#DC5200]/20 focus:border-[#DC5200] cursor-pointer"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <p className="text-sm text-gray-400 sm:hidden shrink-0">
                <span className="font-bold text-[#DC5200]">
                  {filteredProducts.length}
                </span>
                টি
              </p>

              <p className="text-sm text-gray-500 hidden sm:block ml-auto">
                <span className="font-bold text-[#1E1E24]">
                  {filteredProducts.length}
                </span>
                টি পণ্য পাওয়া গেছে
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && <div ref={loaderRef} className="h-10" />}

                {!hasMore && filteredProducts.length > PAGE_SIZE && (
                  <p className="mt-6 text-center text-xs text-gray-400">
                    সকল {filteredProducts.length}টি পণ্য দেখানো হয়েছে
                  </p>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
                  <SlidersHorizontal className="w-7 h-7 text-gray-300" />
                </div>
                <h3 className="text-base font-bold text-[#1E1E24] mb-1">
                  কোনো পণ্য পাওয়া যায়নি
                </h3>
                <p className="text-sm text-gray-400 mb-5">
                  ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন
                </p>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-[#DC5200] text-white text-sm font-bold rounded-xl cursor-pointer hover:bg-[#B84300] transition"
                >
                  ফিল্টার রিসেট করুন
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isFilterDrawerOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsFilterDrawerOpen(false)}
          />
          <div
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-5 shadow-2xl max-h-[85vh] overflow-y-auto flex flex-col"
            style={{ animation: "slideUp 0.3s ease-out" }}
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
            <button
              onClick={() => setIsFilterDrawerOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
            >
              <X className="w-4 h-4" />
            </button>
            <FilterContent
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              onReset={handleReset}
              onApply={() => setIsFilterDrawerOpen(false)}
              isDrawer
            />
          </div>
        </>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

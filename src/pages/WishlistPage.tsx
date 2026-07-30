import React from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, setActivePage } = useShop();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24">
      <div className="flex items-center gap-2 mb-6">
        <Heart className="w-6 h-6 text-[#DC5200] fill-[#DC5200]" />
        <h1 className="text-2xl sm:text-3xl font-black text-[#1E1E24]">
          পছন্দের তালিকা ({savedProducts.length}টি)
        </h1>
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#E8DCCB] max-w-md mx-auto">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#1E1E24]">কোনো পছন্দের পণ্য সেভ করা নেই</h3>
          <p className="text-xs text-gray-500 mt-1">
            পছন্দের পণ্য হার্ট আইকনে ক্লিক করে পরবর্তীতে অর্ডারের জন্য সেভ রাখুন।
          </p>
          <button
            onClick={() => setActivePage('products')}
            className="mt-4 px-5 py-2.5 bg-[#DC5200] text-white text-xs font-bold rounded-xl inline-flex items-center gap-2"
          >
            পণ্য দেখতে ক্লিক করুন
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

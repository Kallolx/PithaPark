import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import {
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Clock,
  Plus,
  Minus,
  Home,
  CheckCircle2,
  Check,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductSlug,
    setActivePage,
    addToCart,
    isInWishlist,
    toggleWishlist,
    navigateToCategory,
  } = useShop();

  const product = products.find((p) => p.slug === selectedProductSlug) || products[0];
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedImage, setSelectedImage] = useState(product.images[0] || product.thumbnail);
  const [quantity, setQuantity] = useState(1);
  const isSaved = isInWishlist(product.id);

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity, false);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-32 md:pb-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-5 flex-wrap">
        <button
          onClick={() => setActivePage('home')}
          className="hover:text-[#DC5200] flex items-center gap-1.5 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          হোম
        </button>
        <span>/</span>
        <button
          onClick={() => navigateToCategory(product.categorySlug)}
          className="hover:text-[#DC5200] cursor-pointer"
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="font-bold text-[#1E1E24] truncate max-w-[160px] sm:max-w-none">
          {product.name}
        </span>
      </div>

      {/* Main white card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 bg-white p-4 sm:p-8 rounded-3xl border border-[#E8DCCB]">
        {/* Image 1:1 */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FAF5EF] border border-[#E8DCCB]">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-3 right-3 p-2.5 rounded-full bg-white shadow-sm cursor-pointer"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#DC5200] text-[#DC5200]' : 'text-gray-700'}`} />
            </button>
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer ${
                    selectedImage === img ? 'border-[#DC5200]' : 'border-[#E8DCCB] opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col space-y-5">
          <div>
            <span className="text-xs font-bold text-[#DC5200] bg-[#FFF2EB] px-3 py-1 rounded-full">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1E1E24] mt-2 leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Price - rainbow glow */}
          <div
            className="inline-flex items-baseline gap-3 self-start px-4 py-3 rounded-xl bg-white"
            style={{
              border: '2px solid transparent',
              backgroundImage:
                'linear-gradient(white, white), linear-gradient(90deg, #ff6b6b, #feca57, #48dbfb, #ff9ff3, #54a0ff)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
            }}
          >
            <span className="text-2xl sm:text-3xl font-black text-[#DC5200]">
              ৳{selectedVariant.price}
            </span>
            {selectedVariant.compareAtPrice &&
              selectedVariant.compareAtPrice > selectedVariant.price && (
                <span className="text-sm text-gray-400 line-through">
                  ৳{selectedVariant.compareAtPrice}
                </span>
              )}
            <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2.5 py-0.5 rounded-md ml-1">
              স্টকে আছে
            </span>
          </div>

          {/* Size variants - bigger size, price middle, tick right */}
          <div>
            <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              সাইজ / পরিমাণ
            </p>
            <div className="space-y-2">
              {product.variants.map((v) => {
                const active = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition cursor-pointer text-left ${
                      active
                        ? 'border-[#DC5200] bg-[#FFF2EB]'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className={`text-base font-bold flex-1 ${active ? 'text-[#DC5200]' : 'text-[#1E1E24]'}`}>
                      {v.name}
                    </span>
                    <span className={`text-base font-bold ${active ? 'text-[#DC5200]' : 'text-gray-700'}`}>
                      ৳{v.price}
                    </span>
                    {v.compareAtPrice && v.compareAtPrice > v.price && (
                      <span className="text-sm text-gray-400 line-through">৳{v.compareAtPrice}</span>
                    )}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#DC5200] text-white' : 'border-2 border-gray-300'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity - total price right, bigger */}
          <div>
            <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              পরিমাণ
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center border border-[#E8DCCB] rounded-xl bg-white overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-[#FAF5EF] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-base font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:bg-[#FAF5EF] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xl font-black text-[#1E1E24]">
                ৳{selectedVariant.price * quantity}
              </span>
            </div>
          </div>

          {/* Desktop buttons */}
          <div className="hidden sm:grid grid-cols-2 gap-3">
            <button
              onClick={() => addToCart(product, selectedVariant, quantity)}
              className="py-3.5 bg-[#FFF2EB] text-[#DC5200] border border-[#DC5200] font-bold text-sm rounded-2xl hover:bg-[#DC5200] hover:text-white transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              কার্টে যোগ করুন
            </button>
            <button
              onClick={handleBuyNow}
              className="py-3.5 bg-[#DC5200] text-white font-bold text-sm rounded-2xl hover:bg-[#B84300] transition cursor-pointer"
            >
              এখনই কিনুন
            </button>
          </div>

          {/* Features */}
          <div className="p-4 rounded-2xl bg-[#FAF5EF] border border-[#E8DCCB] space-y-2.5 text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#DC5200] shrink-0" />
              <span>{product.deliveryNotes}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#DC5200] shrink-0" />
              <span>মেয়াদ: {product.shelfLife}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#DC5200] shrink-0" />
              <span>সংরক্ষণ: {product.storageInstructions}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6 bg-white rounded-3xl p-6 border border-[#E8DCCB] space-y-5">
        <div>
          <h3 className="text-lg font-bold text-[#1E1E24] mb-2 border-l-4 border-[#DC5200] pl-3">
            বিস্তারিত বিবরণ
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">{product.fullDescription}</p>
        </div>
        {product.ingredients?.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-[#1E1E24] mb-2">উপকরণ সমূহ</h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  className="bg-[#FFF2EB] text-[#DC5200] border border-[#DC5200]/20 text-xs font-semibold px-3 py-1 rounded-xl flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold text-[#1E1E24] mb-4">আরও যা দেখতে পারেন</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Mobile sticky - price left bigger, size beside, top shadow */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 z-30 bg-white border-t border-[#E8DCCB] px-3 py-2.5 flex items-center gap-2 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <div className="min-w-0 flex-1 flex items-baseline gap-2">
          <span className="text-xl font-black text-[#DC5200]">
            ৳{selectedVariant.price * quantity}
          </span>
          <span className="text-xs text-gray-500 truncate">{selectedVariant.name}</span>
        </div>
        <button
          onClick={() => addToCart(product, selectedVariant, quantity)}
          className="p-2.5 bg-[#FFF2EB] text-[#DC5200] rounded-xl border border-[#DC5200] cursor-pointer shrink-0"
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
        <button
          onClick={handleBuyNow}
          className="py-2.5 px-4 bg-[#DC5200] text-white font-bold text-xs rounded-xl cursor-pointer shrink-0"
        >
          এখনই কিনুন
        </button>
      </div>
    </div>
  );
};
import React from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { CouponBanner } from '../components/home/CouponBanner';
import { Tag } from 'lucide-react';
import boxBg from '../assets/box-bg.png';

export const OffersPage: React.FC = () => {
  const comboProducts = products.filter((p) => p.categorySlug === 'combo');

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-28 space-y-6">
      {/* 16:9 banner */}
      <div className="w-full aspect-video rounded-3xl overflow-hidden border border-[#E8DCCB]">
        <img
          src={boxBg}
          alt="Special Offers"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Coupon */}
      <CouponBanner />

      {/* Combo products only */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Tag className="w-5 h-5 text-[#DC5200]" />
          <h2 className="text-xl font-bold text-[#1E1E24]">
            কম্বো অফার ({comboProducts.length})
          </h2>
        </div>

        {comboProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {comboProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#E8DCCB]">
            <p className="text-sm text-gray-500">এখন কোনো কম্বো অফার নেই</p>
          </div>
        )}
      </section>
    </div>
  );
};
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';

const orderedSlugs = ['pitha', 'combo', 'achar'];

export const CategoryCarousels: React.FC = () => {
  const { navigateToCategory } = useShop();

  return (
    <>
      {orderedSlugs.map((slug) => {
        const cat = categories.find((c) => c.slug === slug);
        const items = products.filter((p) => p.categorySlug === slug).slice(0, 4);
        if (!cat || items.length === 0) return null;

        return (
          <section key={slug} className="my-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E24]">{cat.name}</h2>
              </div>
              <button
                onClick={() => navigateToCategory(slug)}
                className="text-xs sm:text-sm font-bold text-[#DC5200] hover:underline flex items-center gap-1 cursor-pointer"
              >
                সব দেখুন <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex md:grid md:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
              {items.map((product) => (
                <div key={product.id} className="min-w-[220px] sm:min-w-[260px] md:min-w-0 snap-start">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
};
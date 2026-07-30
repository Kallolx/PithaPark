import React from 'react';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';
import { useShop } from '../../context/ShopContext';

export const CategorySection: React.FC = () => {
  const { navigateToCategory, setActivePage } = useShop();

  return (
    <section className="my-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E24]">ক্যাটাগরি সমূহ</h2>
        </div>
      </div>

      {/* Slider */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 pt-2 px-1 -mx-1 no-scrollbar sm:justify-between sm:gap-0">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigateToCategory(cat.slug)}
            className="group flex flex-col items-center shrink-0 snap-start cursor-pointer w-[80px] sm:w-[100px]"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-2.5 shadow-sm group-hover:ring-2 ring-offset-2 ring-[#DC5200] transition-all">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                loading="lazy"
              />
            </div>
            <h3 className="text-lg text-[#1E1E24] group-hover:text-[#DC5200] transition text-center whitespace-normal leading-tight">
              {cat.name}
            </h3>
          </div>
        ))}
        
        {/* See All Circle */}
        <div
          onClick={() => setActivePage('products')}
          className="group flex flex-col items-center shrink-0 snap-start cursor-pointer w-[80px] sm:w-[100px]"
        >
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-2.5 shadow-sm border-2 border-[#DC5200] group-hover:ring-2 ring-offset-2 ring-[#DC5200] transition-all bg-[#FFF2EB] flex items-center justify-center text-[#DC5200] group-hover:bg-[#DC5200] group-hover:text-white">
            <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 transition-transform group-hover:scale-110" />
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-[#1E1E24] group-hover:text-[#DC5200] transition text-center whitespace-normal leading-tight">
            সব দেখুন
          </h3>
        </div>
      </div>
    </section>
  );
};

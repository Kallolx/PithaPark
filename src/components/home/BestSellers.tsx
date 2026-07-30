import React from "react";
import { ArrowRight, Flame } from "lucide-react";
import { products } from "../../data/products";
import { ProductCard } from "../product/ProductCard";
import { useShop } from "../../context/ShopContext";
import heartGif from '../../assets/heart.gif';

export const BestSellers: React.FC = () => {
  const { setActivePage } = useShop();

  const combo = products.filter((p) => p.categorySlug === "combo").slice(0, 2);
  const pitha = products.filter((p) => p.categorySlug === "pitha").slice(0, 1);
  const other = products.filter((p) => p.categorySlug === "others").slice(0, 1);

  const bestSellerProducts = [...combo, ...pitha, ...other];

  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
            <img
              src={heartGif}
              alt="🔥"
              className="w-7 h-7 object-contain"
            />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E24]">
              বেস্ট সেলার
            </h2>
          </div>
        </div>
        <button
          onClick={() => setActivePage("products")}
          className="text-xs sm:text-sm font-bold text-[#DC5200] hover:underline flex items-center gap-1 cursor-pointer"
        >
          সব দেখুন <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {bestSellerProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

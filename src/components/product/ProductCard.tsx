import React from "react";
import { Heart, ShoppingCart, ArrowRight } from "lucide-react";
import { Product } from "../../types";
import { useShop } from "../../context/ShopContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateToProduct, addToCart, isInWishlist, toggleWishlist } =
    useShop();

  const isSaved = isInWishlist(product.id);
  const startingVariant = product.variants[0];

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.basePrice
      ? Math.round(
          ((product.compareAtPrice - product.basePrice) /
            product.compareAtPrice) *
            100,
        )
      : null;

  return (
    <div className="group bg-white rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      {/* ── Image ── */}
      <div
        className="relative aspect-square w-full cursor-pointer overflow-hidden bg-gray-50"
        onClick={() => navigateToProduct(product.slug)}
      >
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Discount pill */}
        {discount && (
          <span className="absolute top-2.5 left-2.5 bg-[#DC5200] text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">
            -{discount}%
          </span>
        )}

        {/* Best seller pill */}
        {product.bestSeller && !discount && (
          <span className="absolute top-2.5 left-2.5 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">
            Best Seller
          </span>
        )}

        {/* Wishlist — bigger, primary border */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 cursor-pointer
            ${
              isSaved
                ? "bg-[#DC5200] border-[#DC5200] text-white"
                : "bg-white border-[#DC5200] text-[#DC5200] hover:bg-[#DC5200] hover:text-white"
            }`}
          title={isSaved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4.5 h-4.5 ${isSaved ? "fill-white" : ""}`}
            style={{ width: 18, height: 18 }}
          />
        </button>
      </div>

      {/* ── Content ── */}
      <div className="p-3 flex-1 flex flex-col">
        {/* Category + Size */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-bold px-2 py-0.5 rounded-tl-md rounded-tr-md rounded-br-md bg-[#DC5200] text-white uppercase tracking-wider">
            {product.category}
          </span>
          <span className="text-[12px] font-medium text-gray-400">
            {startingVariant.weightOrQuantity}
          </span>
        </div>

        {/* Product name — bigger */}
        <h3
          onClick={() => navigateToProduct(product.slug)}
          className="text-sm sm:text-[15px] leading-snug font-semibold text-[#1E1E24] line-clamp-2 cursor-pointer hover:text-[#DC5200] transition-colors duration-150 mb-3 flex-1"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Price row — main price LEFT, old price RIGHT */}
        <div className="flex items-end justify-between mb-3">
          <span className="font-price text-xl text-[#1E1E24] leading-none">
            ৳{startingVariant.price.toLocaleString("en-IN")}
          </span>
          {startingVariant.compareAtPrice &&
            startingVariant.compareAtPrice > startingVariant.price && (
              <span className="font-medium text-sm text-gray-400 line-through leading-none">
                ৳{startingVariant.compareAtPrice.toLocaleString("en-IN")}
              </span>
            )}
        </div>

        {/* Actions: Cart icon + Buy Now button */}
        <div className="flex items-center gap-2">
          {/* Cart icon */}
          <button
            onClick={() => addToCart(product, startingVariant)}
            className="w-10 h-10 rounded-xl border border-[#DC5200] text-[#DC5200] flex items-center justify-center hover:bg-[#DC5200] hover:text-white transition-all duration-200 active:scale-95 cursor-pointer shrink-0"
            title="Add to cart"
          >
            <ShoppingCart style={{ width: 17, height: 17 }} />
          </button>

          {/* Buy Now — redirects to product detail */}
          <button
            onClick={() => navigateToProduct(product.slug)}
            className="flex-1 h-10 rounded-lg bg-[#DC5200] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#B84300] transition-all duration-200 active:scale-95 cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

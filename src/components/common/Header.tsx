import React, { useState, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  PhoneCall,
  User,
  Tag,
  Package,
  Home,
  ChevronRight,
  LogOut,
  Flame,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { LogoPlaceholder } from "./LogoPlaceholder";
import { MobileSidebar } from "./MobileSidebar";
import { categories } from "../../data/categories";

export const Header: React.FC = () => {
  const {
    activePage,
    setActivePage,
    cart,
    cartTotal,
    wishlist,
    setIsSearchOpen,
    setIsCartOpen,
    navigateToCategory,
    setIsAuthModalOpen,
    user,
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAF5EF]/95 backdrop-blur-md border-b border-[#E8DCCB] transition-all">
        {/* Top Bar for Desktop */}
        <div className="hidden md:block bg-[#DC5200] text-white text-xs py-2 border-b border-[#B84300]">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between font-medium">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-white" />
                হটলাইন: <strong className="font-bold">০৯৬১২-০০০১১১</strong>{" "}
                (সকাল 9টা - রাত 10টা)
              </span>
              <span className="text-white/90">
                ঢাকা সিটিতে ৩ ঘণ্টার মধ্যে ফাস্ট সেম-ডে ডেলিভারি!
              </span>
            </div>
            <div className="flex items-center gap-4 text-white/90">
              <button
                onClick={() => setActivePage("offers")}
                className="hover:text-white transition flex items-center gap-1 cursor-pointer"
              >
                <Tag className="w-3.5 h-3.5" />
                আজকের স্পেশাল অফার
              </button>
              <span className="text-white/40">|</span>
              <button
                onClick={() => setActivePage("orders")}
                className="hover:text-white transition flex items-center gap-1 cursor-pointer"
              >
                <Package className="w-3.5 h-3.5" />
                অর্ডার ট্র্যাকিং
              </button>
            </div>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3 md:gap-6 relative">
          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 bg-white border border-gray-200 text-[#1E1E24] hover:text-[#DC5200] rounded-xl transition cursor-pointer shrink-0"
            aria-label="মোবাইল মেনু খুলুন"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo - centered on mobile */}
          <div
            onClick={() => setActivePage("home")}
            className="cursor-pointer flex items-center absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            <LogoPlaceholder size="lg" />
          </div>

          {/* Desktop Search */}
          <div
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:flex flex-1 max-w-xl relative items-center cursor-pointer group"
          >
            <div className="w-full bg-[#FAF5EF] border border-[#E8DCCB] group-hover:border-[#DC5200] rounded-xl px-4 py-2.5 flex items-center justify-between text-sm text-gray-500 transition">
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-[#DC5200]" />
                <span>আজ কী খুঁজছেন?</span>
              </span>
              <Search className="w-4 h-4" />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 sm:gap-6 ml-auto shrink-0">
            {/* Mobile Search Icon Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="md:hidden text-[#1E1E24] hover:text-[#DC5200] transition cursor-pointer"
              aria-label="পণ্য খুঁজুন"
            >
              <Search className="w-6 h-6" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setActivePage("wishlist")}
              className="relative hidden sm:flex items-center justify-center text-[#1E1E24] hover:text-[#DC5200] transition cursor-pointer"
              title="পছন্দের তালিকা (উইশলিস্ট)"
            >
              <Heart
                className={`w-6 h-6 ${
                  wishlist.length > 0 ? "fill-[#DC5200] text-[#DC5200]" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#DC5200] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Account Button */}
            <button
              onClick={() => {
                if (user.isLoggedIn) {
                  setActivePage("profile");
                } else {
                  setIsAuthModalOpen(true);
                }
              }}
              className="hidden lg:flex items-center text-[#1E1E24] hover:text-[#DC5200] transition cursor-pointer"
              title="অ্যাকাউন্ট"
            >
              <User className="w-6 h-6" />
            </button>

            {/* Cart Sidebar Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center text-[#1E1E24] hover:text-[#DC5200] transition cursor-pointer"
              title="কার্ট"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#DC5200] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Secondary Category Navigation Bar */}
        <div className="hidden md:block bg-white border-t border-[#E8DCCB]/60 shadow-2xs">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center text-sm font-medium">
            <nav className="flex items-center justify-center gap-1 overflow-x-auto py-1.5 no-scrollbar">
              <button
                onClick={() => setActivePage("home")}
                className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  activePage === "home"
                    ? "bg-[#FFF2EB] text-[#DC5200] font-semibold"
                    : "text-gray-700 hover:text-[#DC5200] hover:bg-[#FAF5EF]"
                }`}
              >
                <Home className="w-4 h-4" />
                হোম
              </button>

              <button
                onClick={() => setActivePage("products")}
                className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer ${
                  activePage === "products"
                    ? "bg-[#FFF2EB] text-[#DC5200] font-semibold"
                    : "text-gray-700 hover:text-[#DC5200] hover:bg-[#FAF5EF]"
                }`}
              >
                সব
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => navigateToCategory(cat.slug)}
                  className="px-3 py-1.5 rounded-lg text-gray-700 hover:text-[#DC5200] hover:bg-[#FAF5EF] transition whitespace-nowrap cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}

              <button
                onClick={() => setActivePage("offers")}
                className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                  activePage === "offers"
                    ? "bg-[#FFF2EB] text-[#DC5200] font-semibold"
                    : "text-gray-700 hover:text-[#DC5200] hover:bg-[#FAF5EF]"
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                উৎসবের অফার
              </button>
            </nav>
          </div>
        </div>
      </header>
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};

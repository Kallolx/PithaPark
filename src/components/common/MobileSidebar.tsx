import React, { useEffect } from "react";
import {
  Home,
  Package,
  Tag,
  Heart,
  User,
  Search,
  PhoneCall,
  X,
  ChevronRight,
} from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { LogoPlaceholder } from "./LogoPlaceholder";
import { categories } from "../../data/categories";

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    activePage,
    setActivePage,
    navigateToCategory,
    setIsSearchOpen,
    user,
    setIsAuthModalOpen,
  } = useShop();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 flex md:hidden transition-all duration-300 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Dark Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Left Drawer Container */}
      <div
        className={`relative w-4/5 max-w-sm bg-[#FAF5EF] h-full shadow-2xl flex flex-col z-10 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 bg-[#1E1E24] text-white flex items-center justify-between border-b border-white/10 shrink-0">
          <LogoPlaceholder size="md" />
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition cursor-pointer flex items-center justify-center"
            aria-label="মেনু বন্ধ করুন"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Trigger Inside Drawer */}
        <div className="p-3 bg-white border-b border-[#E8DCCB] shrink-0">
          <button
            onClick={() => {
              onClose();
              setIsSearchOpen(true);
            }}
            className="w-full bg-[#FAF5EF] border border-[#E8DCCB] text-gray-500 rounded-xl px-4 py-2.5 text-sm font-medium flex items-center gap-2 cursor-pointer hover:border-[#DC5200] transition"
          >
            <Search className="w-4 h-4 text-[#DC5200]" />
            <span>কী খুঁজছেন?</span>
          </button>
        </div>

        {/* Nav Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Main Menu */}
          <div>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setActivePage("home");
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-base font-medium transition cursor-pointer ${
                  activePage === "home"
                    ? "bg-[#FFF2EB] text-[#DC5200]"
                    : "text-gray-700 hover:bg-white hover:text-[#DC5200]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Home className="w-5 h-5" />
                  হোম
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>

              <button
                onClick={() => {
                  setActivePage("products");
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-base font-medium transition cursor-pointer ${
                  activePage === "products"
                    ? "bg-[#FFF2EB] text-[#DC5200]"
                    : "text-gray-700 hover:bg-white hover:text-[#DC5200]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Package className="w-5 h-5" />
                  সব
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>

              <button
                onClick={() => {
                  setActivePage("offers");
                  onClose();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-base font-medium transition cursor-pointer ${
                  activePage === "offers"
                    ? "bg-[#FFF2EB] text-[#DC5200]"
                    : "text-gray-700 hover:bg-white hover:text-[#DC5200]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Tag className="w-5 h-5" />
                  বিশেষ ছাড় ও অফার
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              ক্যাটাগরি
            </p>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    navigateToCategory(cat.slug);
                    onClose();
                  }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white text-base font-medium text-gray-700 hover:text-[#DC5200] transition cursor-pointer"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-9 h-9 rounded-xl object-cover border border-[#E8DCCB] shrink-0"
                  />
                  <span className="flex-1 text-left">{cat.name}</span>
                  <span className="text-xs text-gray-400 font-normal">
                    ({cat.productCount})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* User Account */}
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              গ্রাহক অ্যাকাউন্ট
            </p>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setActivePage("orders");
                  onClose();
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-base font-medium text-gray-700 hover:bg-white hover:text-[#DC5200] transition cursor-pointer"
              >
                <Package className="w-5 h-5" />
                অর্ডার ট্র্যাকিং
              </button>
              <button
                onClick={() => {
                  setActivePage("wishlist");
                  onClose();
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-base font-medium text-gray-700 hover:bg-white hover:text-[#DC5200] transition cursor-pointer"
              >
                <Heart className="w-5 h-5" />
                পছন্দের তালিকা
              </button>
              <button
                onClick={() => {
                  if (user.isLoggedIn) {
                    setActivePage("profile");
                  } else {
                    setIsAuthModalOpen(true);
                  }
                  onClose();
                }}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-base font-medium text-gray-700 hover:bg-white hover:text-[#DC5200] transition cursor-pointer"
              >
                <User className="w-5 h-5" />
                {user.isLoggedIn ? "আমার অ্যাকাউন্ট" : "লগইন / রেজিস্টার"}
              </button>
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-white border-t border-[#E8DCCB] text-center text-xs text-gray-500 shrink-0">
          <p className="font-bold text-[#1E1E24]">Designed & Developed By <a href="https://kamrulhasan.site" target="_blank" rel="noopener noreferrer" className="text-[#DC5200] hover:underline">Kallol</a></p>
        </div>
      </div>
    </div>
  );
};

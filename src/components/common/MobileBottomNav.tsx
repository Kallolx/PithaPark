import React from "react";
import { Home, Grid, ShoppingBag, User } from "lucide-react";
import { useShop } from "../../context/ShopContext";
import { ActivePage } from "../../types";
import menuImg from "../../assets/menu.gif";

export const MobileBottomNav: React.FC = () => {
  const { activePage, setActivePage, cart, setIsCartOpen, isCartOpen } =
    useShop();

  if (activePage === "checkout" || activePage === "order-confirmation") {
    return null;
  }

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const leftItems: {
    id: ActivePage;
    label: string;
    icon: React.ElementType;
  }[] = [
    { id: "home", label: "হোম", icon: Home },
    { id: "products", label: "ক্যাটাগরি", icon: Grid },
  ];

  const rightItems: {
    id: ActivePage;
    label: string;
    icon: React.ElementType;
  }[] = [
    { id: "cart", label: "কার্ট", icon: ShoppingBag },
    { id: "profile", label: "প্রোফাইল", icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#1E1E24] text-white border-t border-white/10 shadow-2xl safe-pb rounded-t-3xl">
      <div className="grid grid-cols-5 items-end h-16 px-2 relative">
        {/* Left 2 */}
        {leftItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex flex-col items-center justify-center py-2 transition ${
                isActive ? "text-[#DC5200]" : "text-gray-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "scale-110" : ""}`} />
              <span
                className={`text-[10px] mt-1 ${isActive ? "font-bold" : ""}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Middle Pitha Button */}
        <div className="relative flex justify-center">
          <button
            onClick={() => {
              setActivePage("products");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="absolute -top-20 w-20 h-20 flex items-center justify-center active:scale-95 transition z-10"
          >
            {/* top half bg */}
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-[#1E1E24] rounded-t-full" />
            <img
              src={menuImg}
              alt="Menu"
              className="relative w-16 h-16 object-contain drop-shadow-lg"
            />
          </button>
        </div>

        {/* Right 2 */}
        {rightItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            (item.id === "cart" && isCartOpen) || activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === "cart") {
                  setIsCartOpen(true);
                } else {
                  setActivePage(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`relative flex flex-col items-center justify-center py-2 transition ${
                isActive ? "text-[#DC5200]" : "text-gray-400"
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? "scale-110" : ""}`} />
                {item.id === "cart" && cartItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-[#DC5200] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#1E1E24]">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] mt-1 ${isActive ? "font-bold" : ""}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React from "react";
import { useShop } from "../context/ShopContext";
import {
  CheckCircle2,
  Package,
  Clock,
  ShoppingBag,
  MapPin,
  CreditCard,
} from "lucide-react";

export const OrderConfirmationPage: React.FC = () => {
  const { orders, selectedOrderId, setActivePage } = useShop();
  const currentOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0];

  if (!currentOrder) {
    return (
      <div className="max-w-md mx-auto py-16 text-center px-4">
        <p className="text-gray-500 mb-4">কোনো অর্ডারের তথ্য পাওয়া যায়নি</p>
        <button
          onClick={() => setActivePage("home")}
          className="px-5 py-2.5 bg-[#DC5200] text-white text-sm font-bold rounded-xl cursor-pointer"
        >
          হোমে ফিরে যান
        </button>
      </div>
    );
  }

  const paymentLabel = (() => {
    switch (currentOrder.paymentMethod) {
      case "cash_on_delivery":
        return "ক্যাশ অন ডেলিভারি";
      case "bkash":
        return "বিকাশ";
      case "nagad":
        return "নগদ";
      case "rocket":
        return "রকেট";
      default:
        return String(currentOrder.paymentMethod);
    }
  })();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-28 space-y-5">
      {/* Success */}
      <div className="bg-white rounded-3xl p-6 border border-[#E8DCCB] text-center">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
          অর্ডার সফল
        </span>
        <h1 className="text-2xl font-black text-[#1E1E24] mt-3">ধন্যবাদ!</h1>
        <p className="text-sm text-gray-500 mt-1">আপনার অর্ডার নিশ্চিত হয়েছে</p>
        <p className="text-base font-black text-[#DC5200] mt-3 font-mono">
          #{currentOrder.id}
        </p>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-4">
        <h3 className="text-sm font-bold text-[#1E1E24] flex items-center gap-2">
          <Package className="w-4 h-4 text-[#DC5200]" />
          পণ্য ({currentOrder.items.length})
        </h3>

        <div className="space-y-3">
          {currentOrder.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <img
                src={item.thumbnail}
                alt={item.productName}
                className="w-14 h-14 object-cover bg-[#FAF5EF] border border-[#E8DCCB] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-[#1E1E24] truncate">
                  {item.productName}
                </p>
                <p className="text-xs text-gray-500">
                  {item.variantName} × {item.quantity}
                </p>
              </div>
              <span className="text-sm font-bold text-[#1E1E24]">
                ৳{item.totalPrice}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E8DCCB] pt-3 space-y-1.5 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>সাবটোটাল</span>
            <span>৳{currentOrder.subtotal}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>ডেলিভারি</span>
            <span>৳{currentOrder.deliveryFee}</span>
          </div>
          {currentOrder.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-600 font-semibold">
              <span>ছাড়</span>
              <span>-৳{currentOrder.discountAmount}</span>
            </div>
          )}
          <div className="flex justify-between items-center pt-2 border-t border-[#E8DCCB]">
            <span className="font-bold text-[#1E1E24]">মোট</span>
            <span className="text-xl font-black text-[#DC5200]">
              ৳{currentOrder.totalAmount}
            </span>
          </div>
        </div>
      </div>

      {/* Address & Payment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-[#E8DCCB]">
          <p className="text-xs font-bold text-gray-500 flex items-center gap-1.5 mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#DC5200]" />
            ঠিকানা
          </p>
          <p className="text-sm font-bold text-[#1E1E24]">
            {currentOrder.deliveryAddress.name}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            {currentOrder.deliveryAddress.phone}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {currentOrder.deliveryAddress.address},{" "}
            {currentOrder.deliveryAddress.area}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-[#E8DCCB]">
          <p className="text-xs font-bold text-gray-500 flex items-center gap-1.5 mb-2">
            <CreditCard className="w-3.5 h-3.5 text-[#DC5200]" />
            পেমেন্ট
          </p>
          <p className="text-sm font-bold text-[#1E1E24]">{paymentLabel}</p>
          <p
            className={`text-xs font-bold mt-1 ${currentOrder.paymentStatus === "paid" ? "text-emerald-600" : "text-amber-600"}`}
          >
            {currentOrder.paymentStatus === "paid" ? "পরিশোধিত" : "বকেয়া"}
          </p>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => setActivePage("orders")}
          className="flex-1 py-3.5 bg-[#1E1E24] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          <Package className="w-4 h-4" />
          সব অর্ডার
        </button>
        <button
          onClick={() => setActivePage("home")}
          className="flex-1 py-3.5 bg-[#DC5200] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          আরও কিনুন
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

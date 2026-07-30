import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CartSidebar: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    deliveryLocation,
    setDeliveryLocation,
    deliveryFee,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    couponDiscountAmount,
    cartTotal,
    setActivePage,
  } = useShop();

  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    const res = applyCoupon(couponCodeInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setCouponCodeInput('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-all duration-300 ${
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={() => setIsCartOpen(false)}
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className={`relative w-full max-w-md bg-[#FAF5EF] h-full shadow-2xl flex flex-col z-10 transition-transform duration-300 ease-in-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1E1E24] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#DC5200] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">কার্ট</h2>
              {cart.length > 0 && (
                <p className="text-[11px] text-white/60">{cart.length}টি পণ্য</p>
              )}
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FFF2EB] flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8 text-[#DC5200]" />
            </div>
            <h3 className="text-lg font-bold text-[#1E1E24] mb-2">কার্ট খালি</h3>
            <p className="text-sm text-gray-500 mb-6">পণ্য যোগ করুন</p>
            <button
              onClick={() => {
                setIsCartOpen(false);
                setActivePage('products');
              }}
              className="px-6 py-3 bg-[#DC5200] text-white font-bold text-sm rounded-xl cursor-pointer"
            >
              শপিং শুরু করুন
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 border-b border-[#E8DCCB]/60">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover bg-white shrink-0 border border-[#E8DCCB]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#1E1E24] leading-snug">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.variant.name}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#E8DCCB] rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 text-gray-500 hover:bg-[#FFF2EB] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 text-gray-500 hover:bg-[#FFF2EB] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-black text-[#DC5200]">
                        ৳{item.variant.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-5 bg-white border-t border-[#E8DCCB] space-y-4 shrink-0">
              {/* Coupon */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between text-sm bg-[#FFF2EB] px-3 py-2.5 rounded-xl">
                  <span className="font-bold text-[#DC5200]">{appliedCoupon.code}</span>
                  <button onClick={removeCoupon} className="text-red-500 text-xs font-bold cursor-pointer">
                    সরান
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCouponSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    placeholder="কুপন কোড"
                    className="flex-1 px-3 py-2.5 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#1E1E24] text-white text-sm font-bold rounded-xl cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-xs text-red-500">{couponError}</p>}

              {/* Delivery */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDeliveryLocation('dhaka_inside')}
                  className={`py-2.5 text-xs rounded-xl border transition cursor-pointer ${
                    deliveryLocation === 'dhaka_inside'
                      ? 'border-[#DC5200] bg-[#FFF2EB] text-[#DC5200]'
                      : 'border-[#E8DCCB] text-gray-500'
                  }`}
                >
                  ঢাকা (৳৬০)
                </button>
                <button
                  onClick={() => setDeliveryLocation('dhaka_outside')}
                  className={`py-2.5 text-xs rounded-xl border transition cursor-pointer ${
                    deliveryLocation === 'dhaka_outside'
                      ? 'border-[#DC5200] bg-[#FFF2EB] text-[#DC5200]'
                      : 'border-[#E8DCCB] text-gray-500'
                  }`}
                >
                  বাইরে (৳১২০)
                </button>
              </div>

              {/* Totals */}
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>সাবটোটাল</span>
                  <span>৳{cartSubtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>ডেলিভারি</span>
                  <span>৳{deliveryFee}</span>
                </div>
                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>ছাড়</span>
                    <span>-৳{couponDiscountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-2 border-t border-[#E8DCCB]">
                  <span className="font-bold text-[#1E1E24]">মোট</span>
                  <span className="text-xl font-black text-[#DC5200]">৳{cartTotal}</span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full py-4 bg-[#DC5200] text-white font-bold text-base rounded-xl flex items-center justify-center gap-2 hover:bg-[#B84300] transition cursor-pointer"
              >
                চেকআউট
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
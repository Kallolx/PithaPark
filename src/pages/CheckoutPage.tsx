import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import {
  ShieldCheck,
  ArrowRight,
  Truck,
  CreditCard,
  MapPin,
  User,
} from "lucide-react";

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    deliveryFee,
    couponDiscountAmount,
    cartTotal,
    placeOrder,
    savedAddresses,
    user,
    setActivePage,
    showToast,
  } = useShop();

  const [name, setName] = useState(
    user.name !== "অতিথি গ্রাহক" ? user.name : "",
  );
  const [phone, setPhone] = useState(
    user.phone !== "01700000000" ? user.phone : "",
  );
  const [division, setDivision] = useState("ঢাকা");
  const [district, setDistrict] = useState("ঢাকা");
  const [area, setArea] = useState("ধানমন্ডি");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [deliveryOption, setDeliveryOption] = useState<"standard" | "express">(
    "standard",
  );
  const [paymentMethod, setPaymentMethod] = useState<
    "cash_on_delivery" | "bkash" | "nagad" | "rocket"
  >("cash_on_delivery");
  const [orderNotes, setOrderNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectSavedAddress = (addr: any) => {
    setName(addr.name);
    setPhone(addr.phone);
    setDivision(addr.division);
    setDistrict(addr.district);
    setArea(addr.area);
    setAddress(addr.address);
    if (addr.landmark) setLandmark(addr.landmark);
    showToast("সেভ করা ঠিকানা নির্বাচন করা হয়েছে");
  };

  const handleSubmitOrder = (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!name.trim()) {
      showToast("অনুগ্রহ করে গ্রাহকের নাম প্রদান করুন");
      return;
    }
    if (phone.trim().length < 11) {
      showToast("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন");
      return;
    }
    if (!address.trim()) {
      showToast("সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder(
        {
          id: `addr-${Date.now()}`,
          name,
          phone,
          division,
          district,
          area,
          address,
          landmark,
        },
        paymentMethod,
        deliveryOption,
        orderNotes,
      );
      setIsSubmitting(false);
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#1E1E24]">
          কার্টে কোনো পণ্য নেই
        </h2>
        <button
          onClick={() => setActivePage("products")}
          className="px-5 py-2.5 bg-[#DC5200] text-white font-bold text-sm rounded-xl cursor-pointer"
        >
          পণ্য দেখুন
        </button>
      </div>
    );
  }

  const expressFee = deliveryFee + 50;
  const currentDeliveryFee =
    deliveryOption === "express" ? expressFee : deliveryFee;
  const finalTotal = cartSubtotal - couponDiscountAmount + currentDeliveryFee;

  const paymentLabel: Record<string, string> = {
    cash_on_delivery: "ক্যাশ অন ডেলিভারি",
    bkash: "বিকাশ",
    nagad: "নগদ",
    rocket: "রকেট",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 pb-36 md:pb-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
        <button
          onClick={() => setActivePage("home")}
          className="hover:text-[#DC5200] cursor-pointer"
        >
          হোম
        </button>
        <span>/</span>
        <button
          onClick={() => setActivePage("cart")}
          className="hover:text-[#DC5200] cursor-pointer"
        >
          কার্ট
        </button>
        <span>/</span>
        <span className="font-bold text-[#1E1E24]">চেকআউট</span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-[#1E1E24] mb-6">
        চেকআউট
      </h1>

      <form
        onSubmit={handleSubmitOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
      >
        {/* Left */}
        <div className="lg:col-span-7 space-y-4">
          {savedAddresses.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-[#E8DCCB]">
              <p className="text-xs font-bold text-gray-600 mb-2">
                সেভ করা ঠিকানা
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {savedAddresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => handleSelectSavedAddress(addr)}
                    className="p-3 text-left rounded-xl border border-[#E8DCCB] hover:border-[#DC5200] bg-[#FAF5EF] text-xs cursor-pointer"
                  >
                    <p className="font-bold text-[#1E1E24]">{addr.name}</p>
                    <p className="text-gray-500 truncate">
                      {addr.address}, {addr.area}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customer */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-4">
            <h3 className="text-base font-bold text-[#1E1E24] flex items-center gap-2">
              <User className="w-5 h-5 text-[#DC5200]" />
              গ্রাহকের তথ্য
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  পূর্ণ নাম *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="আপনার নাম"
                  className="w-full px-3.5 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  মোবাইল *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  maxLength={11}
                  className="w-full px-3.5 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-4">
            <h3 className="text-base font-bold text-[#1E1E24] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#DC5200]" />
              ডেলিভারি ঠিকানা
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  বিভাগ
                </label>
                <select
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full p-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm"
                >
                  <option value="ঢাকা">ঢাকা</option>
                  <option value="চট্টগ্রাম">চট্টগ্রাম</option>
                  <option value="রাজশাহী">রাজশাহী</option>
                  <option value="সিলেট">সিলেট</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  জেলা
                </label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full p-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm"
                >
                  <option value="ঢাকা">ঢাকা</option>
                  <option value="গাজীপুর">গাজীপুর</option>
                  <option value="নারায়ণগঞ্জ">নারায়ণগঞ্জ</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  এলাকা
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="ধানমন্ডি"
                  className="w-full px-3 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">
                বিস্তারিত ঠিকানা *
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="বাসা নং, রোড নং..."
                rows={2}
                className="w-full p-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">
                ল্যান্ডমার্ক (ঐচ্ছিক)
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="পরিচিত স্থান"
                className="w-full px-3 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm"
              />
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-3">
            <h3 className="text-base font-bold text-[#1E1E24] flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#DC5200]" />
              ডেলিভারি
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryOption("standard")}
                className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer ${
                  deliveryOption === "standard"
                    ? "border-[#DC5200] bg-[#FFF2EB]"
                    : "border-[#E8DCCB] bg-[#FAF5EF]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-bold text-sm ${deliveryOption === "standard" ? "text-[#DC5200]" : "text-[#1E1E24]"}`}
                  >
                    স্ট্যান্ডার্ড
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white border border-[#E8DCCB] text-gray-500">
                    2-4 ঘণ্টা
                  </span>
                </div>
                <span
                  className={`font-bold text-sm ${deliveryOption === "standard" ? "text-[#DC5200]" : "text-[#1E1E24]"}`}
                >
                  ৳{deliveryFee}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryOption("express")}
                className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer ${
                  deliveryOption === "express"
                    ? "border-[#DC5200] bg-[#FFF2EB]"
                    : "border-[#E8DCCB] bg-[#FAF5EF]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-bold text-sm ${deliveryOption === "express" ? "text-[#DC5200]" : "text-[#1E1E24]"}`}
                  >
                    এক্সপ্রেস
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white border border-[#E8DCCB] text-gray-500">
                    1 ঘণ্টা
                  </span>
                </div>
                <span
                  className={`font-bold text-sm ${deliveryOption === "express" ? "text-[#DC5200]" : "text-[#1E1E24]"}`}
                >
                  ৳{expressFee}
                </span>
              </button>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-3">
            <h3 className="text-base font-bold text-[#1E1E24] flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#DC5200]" />
              পেমেন্ট
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "cash_on_delivery", label: "ক্যাশ অন ডেলিভারি" },
                { id: "bkash", label: "বিকাশ" },
                { id: "nagad", label: "নগদ" },
                { id: "rocket", label: "রকেট" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`p-3.5 rounded-xl border-2 text-sm font-bold cursor-pointer ${
                    paymentMethod === m.id
                      ? "border-[#DC5200] bg-[#FFF2EB] text-[#DC5200]"
                      : "border-[#E8DCCB] bg-[#FAF5EF] text-gray-700"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB]">
            <label className="text-xs font-bold text-gray-600 block mb-2">
              নোট (ঐচ্ছিক)
            </label>
            <input
              type="text"
              value={orderNotes}
              onChange={(e) => setOrderNotes(e.target.value)}
              placeholder="বিশেষ নির্দেশনা..."
              className="w-full p-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
            />
          </div>
        </div>

        {/* Right sticky summary - richer */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] sticky top-20 space-y-4">
            <h3 className="text-base font-bold text-[#1E1E24]">
              অর্ডার সামারি ({cart.length}টি)
            </h3>

            <div className="space-y-3 max-h-56 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.name}
                    className="w-14 h-14 object-cover bg-[#FAF5EF] border border-[#E8DCCB] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-[#1E1E24] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.variant.name} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#1E1E24]">
                    ৳{item.variant.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E8DCCB] pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>সাবটোটাল</span>
                <span>৳{cartSubtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>
                  ডেলিভারি (
                  {deliveryOption === "express" ? "এক্সপ্রেস" : "স্ট্যান্ডার্ড"}
                  )
                </span>
                <span>৳{currentDeliveryFee}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>পেমেন্ট</span>
                <span className="font-medium text-[#1E1E24]">
                  {paymentLabel[paymentMethod]}
                </span>
              </div>
              {couponDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>ছাড়</span>
                  <span>-৳{couponDiscountAmount}</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-3 border-t border-[#E8DCCB]">
                <span className="font-bold text-[#1E1E24]">মোট</span>
                <span className="text-2xl font-black text-[#DC5200]">
                  ৳{finalTotal}
                </span>
              </div>
            </div>

            {(name || phone || address) && (
              <div className="bg-[#FAF5EF] rounded-xl p-3 text-xs text-gray-600 space-y-1">
                {name && (
                  <p>
                    <span className="font-bold text-[#1E1E24]">নাম:</span>{" "}
                    {name}
                  </p>
                )}
                {phone && (
                  <p>
                    <span className="font-bold text-[#1E1E24]">ফোন:</span>{" "}
                    {phone}
                  </p>
                )}
                {address && (
                  <p className="line-clamp-2">
                    <span className="font-bold text-[#1E1E24]">ঠিকানা:</span>{" "}
                    {address}
                    {area ? `, ${area}` : ""}
                  </p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`hidden lg:flex w-full py-4 text-white font-bold text-base rounded-xl items-center justify-center gap-2 cursor-pointer ${
                isSubmitting ? "bg-gray-400" : "bg-[#DC5200] hover:bg-[#B84300]"
              }`}
            >
              {isSubmitting ? (
                "প্রসেস হচ্ছে..."
              ) : (
                <>
                  অর্ডার নিশ্চিত করুন
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="hidden lg:flex text-xs text-gray-500 items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              নিরাপদ চেকআউট ও হোম ডেলিভারি
            </p>
          </div>
        </div>
      </form>

      {/* Mobile bottom sticky */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E8DCCB] px-4 py-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500">
              {cart.length}টি · {paymentLabel[paymentMethod]}
            </p>
            <p className="text-xl font-black text-[#DC5200]">৳{finalTotal}</p>
          </div>
          <button
            type="button"
            onClick={() => handleSubmitOrder()}
            disabled={isSubmitting}
            className={`px-6 py-3.5 text-white font-bold text-sm rounded-xl flex items-center gap-2 cursor-pointer ${
              isSubmitting ? "bg-gray-400" : "bg-[#DC5200]"
            }`}
          >
            {isSubmitting ? "প্রসেস..." : "অর্ডার করুন"}
            {!isSubmitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { useShop } from "../context/ShopContext";
import { Package, ChevronRight } from "lucide-react";

export const OrdersPage: React.FC = () => {
  const { orders, navigateToOrderDetails, setActivePage } = useShop();
  const [activeTab, setActiveTab] = useState<"all" | "active" | "completed">(
    "all",
  );

  const filteredOrders = orders.filter((o) => {
    if (activeTab === "active") {
      return o.status !== "পৌঁছে দেওয়া হয়েছে" && o.status !== "বাতিল হয়েছে";
    }
    if (activeTab === "completed") {
      return o.status === "পৌঁছে দেওয়া হয়েছে";
    }
    return true;
  });

  const paymentLabel = (method: string) => {
    if (method === "cash_on_delivery") return "ক্যাশ অন ডেলিভারি";
    if (method === "bkash") return "বিকাশ";
    if (method === "nagad") return "নগদ";
    if (method === "rocket") return "রকেট";
    return method.toUpperCase();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-28">
      <h1 className="text-2xl sm:text-3xl font-black text-[#1E1E24] mb-5">
        আমার অর্ডার
      </h1>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6">
        {[
          { id: "all", label: `সব (${orders.length})` },
          { id: "active", label: "চলতি" },
          { id: "completed", label: "সম্পন্ন" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-2.5 text-sm font-bold rounded-full whitespace-nowrap transition cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#DC5200] text-white shadow-sm"
                : "bg-white text-gray-600 border border-[#E8DCCB] hover:border-[#DC5200] hover:text-[#DC5200]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-3">
          {filteredOrders.map((ord) => (
            <button
              key={ord.id}
              onClick={() => navigateToOrderDetails(ord.id)}
              className="w-full bg-white rounded-2xl p-4 border border-[#E8DCCB] text-left hover:border-[#DC5200]/50 transition cursor-pointer"
            >
              {/* Top row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <p className="text-sm font-bold text-[#1E1E24]">#{ord.id}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {ord.createdAt}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#DC5200] bg-[#FFF2EB] px-2.5 py-1 rounded-full shrink-0">
                  {ord.status}
                </span>
              </div>

              {/* Items + total */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {ord.items.slice(0, 3).map((item, idx) => (
                    <img
                      key={idx}
                      src={item.thumbnail}
                      alt={item.productName}
                      className="w-11 h-11 object-cover border-2 border-white bg-[#FAF5EF] shrink-0"
                    />
                  ))}
                  {ord.items.length > 3 && (
                    <div className="w-11 h-11 bg-[#FAF5EF] border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-500">
                      +{ord.items.length - 3}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">
                    {ord.items.length}টি আইটেম ·{" "}
                    {paymentLabel(ord.paymentMethod)}
                  </p>
                  <p className="text-base font-black text-[#DC5200] mt-0.5">
                    ৳{ord.totalAmount}
                  </p>
                </div>

                <ChevronRight className="w-5 h-5 text-gray-300 shrink-0" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#E8DCCB]">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF5EF] flex items-center justify-center mx-auto mb-4">
            <Package className="w-7 h-7 text-gray-300" />
          </div>
          <h3 className="text-base font-bold text-[#1E1E24]">
            কোনো অর্ডার নেই
          </h3>
          <p className="text-sm text-gray-500 mt-1 mb-5">
            এখনই অর্ডার করে মিষ্টিমুখ করুন
          </p>
          <button
            onClick={() => setActivePage("products")}
            className="px-6 py-3 bg-[#DC5200] text-white text-sm font-bold rounded-xl cursor-pointer"
          >
            কেনাকাটা করুন
          </button>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Truck, Clock, ShieldCheck, PhoneCall } from 'lucide-react';

export const DeliveryBanner: React.FC = () => {
  return (
    <div className="my-8 bg-[#1E1E24] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#DC5200] text-white px-3 py-1 rounded-full text-xs font-bold">
            <Truck className="w-3.5 h-3.5" />
            ফাস্ট ডেলিভারি সার্ভিস
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-amber-50">
            নির্বাচিত এলাকায় দ্রুত ও নিরাপদ হোম ডেলিভারি
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-xl">
            ঢাকার ভেতরে মাত্র ২-৪ ঘণ্টার মধ্যে ধোঁয়া ওঠা গরম সিঙ্গারা-সমুচা ও ঠান্ডা বগুড়ার মিষ্টি দই সরাসরি আপনার দরজায় পৌঁছে দেওয়া হয়।
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-amber-200">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Clock className="w-4 h-4 text-[#DC5200]" />
              ঢাকার ভেতরে ৳৬০
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ভাঙ্গা-প্রতিরোধক বিশেষ প্যাকেজিং
            </span>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col items-center justify-center bg-white/5 border border-white/10 p-5 rounded-2xl text-center">
          <p className="text-xs text-gray-300 mb-1">অর্ডারের জন্য সরাসরি ফোন করুন</p>
          <a
            href="tel:09612000111"
            className="text-lg font-black text-amber-400 hover:underline flex items-center gap-2"
          >
            <PhoneCall className="w-5 h-5 text-[#DC5200]" />
            ০৯৬১২-০০০১১১
          </a>
          <p className="text-[11px] text-gray-400 mt-1">সকাল ৯টা - রাত ১০টা পর্যন্ত খোলা</p>
        </div>
      </div>
    </div>
  );
};

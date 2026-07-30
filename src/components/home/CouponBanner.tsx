import React from 'react';
import { Tag, Copy, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CouponBanner: React.FC = () => {
  const { showToast } = useShop();
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('MITHAS10');
    setCopied(true);
    showToast('কুপন কোড "MITHAS10" কপি করা হয়েছে!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-8 rounded-3xl bg-gradient-to-r from-[#DC5200] via-[#E67E22] to-[#DC5200] text-white p-5 sm:p-6 shadow-md relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
          <Tag className="w-6 h-6 text-amber-200" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-black text-amber-50">
            প্রথম অর্ডারে বিশেষ ১০% মূল্যছাড়!
          </h3>
          <p className="text-xs text-amber-100/90 mt-0.5">
            সর্বনিম্ন ৳৫০০ টাকার মিষ্টি বা নাস্তা কেনাকাটায় ডিসকাউন্ট পেতে কোড ব্যবহার করুন।
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
        <div className="px-3 py-1 font-mono font-bold text-sm tracking-wider text-amber-200">
          MITHAS10
        </div>
        <button
          onClick={handleCopy}
          className="px-4 py-2 rounded-xl bg-white text-[#DC5200] font-bold text-xs hover:bg-amber-50 transition flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              কপি হয়েছে
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              কোড কপি করুন
            </>
          )}
        </button>
      </div>
    </div>
  );
};

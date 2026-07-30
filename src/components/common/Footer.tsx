import React from "react";
import { LogoPlaceholder } from "./LogoPlaceholder";
import { useShop } from "../../context/ShopContext";
import { categories } from "../../data/categories";
import paymentImg from "../../assets/payment.png";
import {
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";

export const Footer: React.FC = () => {
  const { setActivePage, navigateToCategory } = useShop();

  return (
    <footer className="bg-[#1E1E24] text-amber-50/90 pt-12 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10 text-center md:text-left">
          {/* Col 1 */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <LogoPlaceholder size="lg" />
            <p className="text-xs text-gray-300 leading-relaxed">
              ঐতিহ্যবাহী স্বাদের খাঁটি গাভীর দুধের মিষ্টি, বগুড়ার ঐতিহ্যবাহী
              মিষ্টি দই ও গরম মচমচে খাস নাস্তার সেরা বিশ্বস্ত অনলাইন প্রতিষ্ঠান।
            </p>
            <div className="flex items-center gap-3 text-xs text-amber-200">
              <ShieldCheck className="w-4 h-4 text-[#DC5200]" />
              <span>100% প্রিজারভেটিভ মুক্ত ও হাইজিনিক</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 border-l-2 border-[#DC5200] pl-2.5 inline-block">
              ক্যাটাগরি সমূহ
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigateToCategory(cat.slug)}
                    className="hover:text-[#DC5200] transition cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setActivePage("offers")}
                  className="hover:text-amber-400 text-amber-300 transition font-medium cursor-pointer"
                >
                  স্পেশাল অফার ও ডিসকাউন্ট
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 border-l-2 border-[#DC5200] pl-2.5 inline-block">
              প্রয়োজনীয় লিংক
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <button
                  onClick={() => setActivePage("orders")}
                  className="hover:text-[#DC5200] transition cursor-pointer"
                >
                  অর্ডার ট্র্যাকিং
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage("profile")}
                  className="hover:text-[#DC5200] transition cursor-pointer"
                >
                  আমার অ্যাকাউন্ট
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage("wishlist")}
                  className="hover:text-[#DC5200] transition cursor-pointer"
                >
                  উইশলিস্ট
                </button>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 pt-1 text-gray-400">
                <Truck className="w-3.5 h-3.5 text-[#DC5200]" />
                ডেলিভারি সময়: 12-24 ঘণ্টা
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                <RefreshCw className="w-3.5 h-3.5 text-[#DC5200]" />
                No রিটার্ন পলিসি
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white mb-4 border-l-2 border-[#DC5200] pl-2.5 inline-block">
              যোগাযোগ ও হেল্পলাইন
            </h4>
            <div className="flex items-start justify-center md:justify-start gap-2.5 text-xs text-gray-300">
              <PhoneCall className="w-4 h-4 text-[#DC5200] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">০৯৬১২-০০০১১১</p>
                <p className="text-[11px] text-gray-400">
                  প্রতিদিন সকাল ৯টা - রাত ১০টা
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5 text-xs text-gray-300">
              <Mail className="w-4 h-4 text-[#DC5200] shrink-0" />
              <span>support@mishthan.bd</span>
            </div>
            <div className="flex items-start justify-center md:justify-start gap-2.5 text-xs text-gray-300">
              <MapPin className="w-4 h-4 text-[#DC5200] shrink-0 mt-0.5" />
              <span>রোড ২৭, ধানমন্ডি, ঢাকা - ১২০৯</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 w-full flex flex-col items-center justify-center gap-4 text-xs text-gray-400">
          <p className="text-center w-full">
            PithaPark by Tanjila © ২০২৬ - সর্বস্বত্ব সংরক্ষিত। ঐতিহ্যবাহী মিষ্টি
            ও নাস্তা।
          </p>
          <img
            src={paymentImg}
            alt="Payment methods"
            className="h-14 md:h-24 w-auto max-w-2xl object-contain mx-auto"
          />
        </div>
      </div>
    </footer>
  );
};

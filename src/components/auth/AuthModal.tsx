import React, { useState } from 'react';
import { X, Phone, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, updateUserProfile, showToast } = useShop();

  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 11) {
      showToast('সঠিক ১১ ডিজিটের মোবাইল নম্বর প্রদান করুন');
      return;
    }
    setStep('otp');
    showToast('আপনার মোবাইলে ৪ ডিজিটের ওটিপি পাঠানো হয়েছে (ডেমো: 1234)');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '1234' && otp.length !== 4) {
      showToast('ওটিপি সঠিক নয়! ডেমো কোড "1234" লিখুন');
      return;
    }
    setStep('profile');
  };

  const handleCompleteLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || 'সম্মানিত গ্রাহক';
    updateUserProfile({
      name: finalName,
      phone,
      isLoggedIn: true,
    });
    setIsAuthModalOpen(false);
    showToast(`স্বাগতম, ${finalName}! অ্যাকাউন্ট সফলভাবে যুক্ত হয়েছে।`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF5EF] w-full max-w-md rounded-3xl shadow-2xl border border-[#E8DCCB] overflow-hidden">
        {/* Modal Header */}
        <div className="p-4 bg-[#1E1E24] text-white flex items-center justify-between">
          <h3 className="text-sm font-bold text-amber-50">গ্রাহক অ্যাকাউন্ট সার্ভিস</h3>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1 rounded-lg bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-[#FFF2EB] text-[#DC5200] rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#1E1E24]">লগইন বা নিবন্ধন করুন</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  আপনার মোবাইল নম্বর দিয়ে সহজেই কেনাকাটা অব্যাহত রাখুন
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  মোবাইল নম্বর
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-xs font-bold text-gray-500">
                    +৮৮
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    maxLength={11}
                    className="w-full pl-12 pr-4 py-2.5 bg-white border border-[#E8DCCB] rounded-xl text-sm text-[#1E1E24] focus:outline-none focus:ring-2 focus:ring-[#DC5200]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#DC5200] text-white font-bold text-sm rounded-xl hover:bg-[#B84300] transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                ওটিপি পাঠান <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(false)}
                  className="text-xs text-gray-500 hover:underline cursor-pointer"
                >
                  অতিথি হিসেবে কেনাকাটা চালিয়ে যান
                </button>
              </div>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-amber-100 text-[#DC5200] rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Lock className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#1E1E24]">ওটিপি ভেরিফিকেশন</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  <span className="font-semibold text-gray-800">{phone}</span> নম্বরে পাঠানো ৪ ডিজিটের কোডটি লিখুন (ডেমো কোড: 1234)
                </p>
              </div>

              <div>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="1 2 3 4"
                  maxLength={4}
                  className="w-full text-center tracking-widest text-xl font-bold py-3 bg-white border border-[#E8DCCB] rounded-xl text-[#1E1E24] focus:outline-none focus:ring-2 focus:ring-[#DC5200]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#DC5200] text-white font-bold text-sm rounded-xl hover:bg-[#B84300] transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                যাচাই করুন <CheckCircle2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setStep('phone')}
                className="w-full text-xs text-gray-500 hover:underline cursor-pointer text-center"
              >
                মোবাইল নম্বর পরিবর্তন করুন
              </button>
            </form>
          )}

          {step === 'profile' && (
            <form onSubmit={handleCompleteLogin} className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#1E1E24]">আপনার নাম লিখুন</h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  আপনার অর্ডারের ডেলিভারির জন্য নাম প্রয়োজন
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  আপনার সম্পূর্ণ নাম
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: তানজিলা রহমান"
                  className="w-full px-4 py-2.5 bg-white border border-[#E8DCCB] rounded-xl text-sm text-[#1E1E24] focus:outline-none focus:ring-2 focus:ring-[#DC5200]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#DC5200] text-white font-bold text-sm rounded-xl hover:bg-[#B84300] transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                সম্পন্ন করুন
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

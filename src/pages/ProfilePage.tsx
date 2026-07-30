import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  MapPin,
  Package,
  Heart,
  PhoneCall,
  Plus,
  Edit2,
  LogOut,
  ChevronRight,
  X,
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const {
    user,
    updateUserProfile,
    savedAddresses,
    addSavedAddress,
    setActivePage,
    setIsAuthModalOpen,
  } = useShop();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [phoneInput, setPhoneInput] = useState(user.phone);

  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrName, setNewAddrName] = useState(user.name);
  const [newAddrPhone, setNewAddrPhone] = useState(user.phone);
  const [newAddrArea, setNewAddrArea] = useState('');
  const [newAddrText, setNewAddrText] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name: nameInput, phone: phoneInput });
    setIsEditingProfile(false);
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrText.trim() || !newAddrArea.trim()) return;
    addSavedAddress({
      name: newAddrName,
      phone: newAddrPhone,
      division: 'ঢাকা',
      district: 'ঢাকা',
      area: newAddrArea,
      address: newAddrText,
    });
    setIsAddingAddress(false);
    setNewAddrArea('');
    setNewAddrText('');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-28 space-y-5">
      {/* Profile header */}
      <div className="bg-white rounded-3xl p-5 border border-[#E8DCCB] flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#FFF2EB] text-[#DC5200] border-2 border-[#DC5200] flex items-center justify-center font-black text-2xl shrink-0">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-black text-[#1E1E24] truncate">{user.name}</h1>
          <p className="text-sm text-gray-500">{user.phone}</p>
          <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md mt-1">
            যাচাইকৃত গ্রাহক
          </span>
        </div>
        <button
          onClick={() => setIsEditingProfile(!isEditingProfile)}
          className="p-2.5 rounded-xl bg-[#FAF5EF] hover:bg-[#FFF2EB] text-[#DC5200] cursor-pointer"
        >
          {isEditingProfile ? <X className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Edit form */}
      {isEditingProfile && (
        <form onSubmit={handleSaveProfile} className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-4">
          <h3 className="text-sm font-bold text-[#1E1E24]">প্রোফাইল এডিট</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">নাম</label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3.5 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">মোবাইল</label>
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full px-3.5 py-3 bg-[#FAF5EF] border border-[#E8DCCB] rounded-xl text-sm focus:outline-none focus:border-[#DC5200]"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-[#DC5200] text-white text-sm font-bold rounded-xl cursor-pointer"
          >
            সেভ করুন
          </button>
        </form>
      )}

      {/* Quick links */}
      <div className="bg-white rounded-2xl border border-[#E8DCCB] overflow-hidden divide-y divide-[#E8DCCB]">
        <button
          onClick={() => setActivePage('orders')}
          className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF5EF] transition cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FFF2EB] flex items-center justify-center shrink-0">
            <Package className="w-5 h-5 text-[#DC5200]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-[#1E1E24]">অর্ডার ইতিহাস</p>
            <p className="text-xs text-gray-500">আপনার সব অর্ডার দেখুন</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        <button
          onClick={() => setActivePage('wishlist')}
          className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF5EF] transition cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FFF2EB] flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 text-[#DC5200]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-[#1E1E24]">উইশলিস্ট</p>
            <p className="text-xs text-gray-500">পছন্দের পণ্যসমূহ</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>

        <a
          href="tel:09612000111"
          className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF5EF] transition cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FFF2EB] flex items-center justify-center shrink-0">
            <PhoneCall className="w-5 h-5 text-[#DC5200]" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-[#1E1E24]">হেল্পলাইন</p>
            <p className="text-xs text-gray-500">০৯৬১২-০০০১১১</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </a>
      </div>

      {/* Addresses */}
      <div className="bg-white rounded-2xl p-5 border border-[#E8DCCB] space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#1E1E24] flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#DC5200]" />
            সেভ করা ঠিকানা
          </h3>
          <button
            onClick={() => setIsAddingAddress(!isAddingAddress)}
            className="text-xs font-bold text-[#DC5200] flex items-center gap-1 cursor-pointer"
          >
            {isAddingAddress ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {isAddingAddress ? 'বন্ধ' : 'নতুন'}
          </button>
        </div>

        {isAddingAddress && (
          <form onSubmit={handleCreateAddress} className="bg-[#FAF5EF] p-4 rounded-xl border border-[#E8DCCB] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">এলাকা</label>
                <input
                  type="text"
                  value={newAddrArea}
                  onChange={(e) => setNewAddrArea(e.target.value)}
                  placeholder="ধানমন্ডি"
                  className="w-full px-3 py-2.5 bg-white border border-[#E8DCCB] rounded-xl text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">ঠিকানা</label>
                <input
                  type="text"
                  value={newAddrText}
                  onChange={(e) => setNewAddrText(e.target.value)}
                  placeholder="বাসা ৪৫/এ, রোড ২৭"
                  className="w-full px-3 py-2.5 bg-white border border-[#E8DCCB] rounded-xl text-sm"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#DC5200] text-white text-sm font-bold rounded-xl cursor-pointer"
            >
              যুক্ত করুন
            </button>
          </form>
        )}

        {savedAddresses.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">কোনো ঠিকানা সেভ নেই</p>
        ) : (
          <div className="space-y-2">
            {savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 rounded-xl border border-[#E8DCCB] bg-[#FAF5EF]"
              >
                <p className="text-sm font-bold text-[#1E1E24]">
                  {addr.name} · {addr.phone}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {addr.address}, {addr.area}, {addr.district}
                </p>
                {addr.landmark && (
                  <p className="text-[11px] text-gray-400 mt-0.5">ল্যান্ডমার্ক: {addr.landmark}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Logout */}
      <button
        onClick={() => setIsAuthModalOpen(true)}
        className="w-full py-3.5 text-sm font-bold text-red-600 bg-white border border-red-100 rounded-xl hover:bg-red-50 transition flex items-center justify-center gap-2 cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        অন্য অ্যাকাউন্টে লগইন
      </button>
    </div>
  );
};
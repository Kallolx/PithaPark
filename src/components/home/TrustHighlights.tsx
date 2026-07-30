import React from 'react';
import img1 from '../../assets/1.png';
import img2 from '../../assets/2.png';
import img3 from '../../assets/3.png';
import img4 from '../../assets/4.png';

export const TrustHighlights: React.FC = () => {
  const highlights = [
    {
      image: img1,
      title: 'খাঁটি উপকরণ',
      desc: '১০০% গাভীর দুধ ও টাটকা ছানা',
    },
    {
      image: img2,
      title: 'উন্নত মান',
      desc: 'সম্পূর্ণ হাইজিনিক প্যাক ও কেমিকেলমুক্ত',
    },
    {
      image: img3,
      title: 'দ্রুত ডেলিভারি',
      desc: 'ঢাকার ভেতরে ৩ ঘণ্টার মধ্যে সেম-ডে',
    },
    {
      image: img4,
      title: 'স্বাদের নিশ্চয়তা',
      desc: 'সুন্দর প্রিমিয়াম গিফট প্যাকেজিং',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-[#E8DCCB] shadow-2xs my-6 grid grid-cols-4 divide-x divide-[#E8DCCB] overflow-hidden">
      {highlights.map((item, index) => {
        return (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-3 sm:p-5 group text-center hover:bg-[#FAF5EF] transition cursor-pointer"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 transition transform group-hover:scale-110">
              <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
            </div>
            <h4 className="text-[11px] sm:text-sm font-bold text-[#1E1E24]">
              {item.title}
            </h4>
            <p className="text-[10px] sm:text-xs text-gray-500 line-clamp-1 mt-0.5 hidden sm:block">
              {item.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
};

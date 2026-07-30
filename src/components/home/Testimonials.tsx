import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import r1 from "../../assets/review/1.jpg";
import r2 from "../../assets/review/2.jpg";
import r3 from "../../assets/review/3.jpg";
import r4 from "../../assets/review/4.jpg";
import r5 from "../../assets/review/5.jpg";
import r6 from "../../assets/review/6.jpg";

const reviews = [r1, r2, r3, r4, r5, r6];

export const Testimonials: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="my-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1E1E24]">
          গ্রাহকদের ভালোবাসা
        </h2>
        <button className="flex items-center gap-1 text-xs sm:text-sm font-bold text-[#DC5200] hover:underline cursor-pointer">
          সব দেখুন <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="columns-2 md:columns-3 gap-3 space-y-3">
        {reviews.map((src, i) => (
          <div
            key={i}
            onClick={() => setActive(src)}
            className="break-inside-avoid rounded-2xl overflow-hidden border border-[#E8DCCB] shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <img
              src={src}
              alt={`Review ${i + 1}`}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 text-white hover:bg-white/30"
            onClick={() => setActive(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={active}
            alt="Review"
            className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

import React from 'react';
import { Variant } from '../../types';
import { Check } from 'lucide-react';

interface ProductVariantSelectorProps {
  variants: Variant[];
  selectedVariant: Variant;
  onSelectVariant: (variant: Variant) => void;
}

export const ProductVariantSelector: React.FC<ProductVariantSelectorProps> = ({
  variants,
  selectedVariant,
  onSelectVariant,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-gray-700 uppercase tracking-wider block">
        সাইজ / পরিমাণ নির্বাচন করুন:
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {variants.map((v) => {
          const isSelected = v.id === selectedVariant.id;
          return (
            <button
              key={v.id}
              onClick={() => onSelectVariant(v)}
              className={`p-3 rounded-xl border text-left flex items-center justify-between transition cursor-pointer select-none ${
                isSelected
                  ? 'border-[#DC5200] bg-[#FFF2EB] text-[#DC5200] shadow-2xs font-semibold'
                  : 'border-[#E8DCCB] bg-white text-gray-700 hover:border-gray-400'
              }`}
            >
              <div>
                <p className="text-xs font-bold">{v.name}</p>
                <p className="text-xs mt-0.5">
                  ৳ {v.price}{' '}
                  {v.compareAtPrice && (
                    <span className="line-through text-gray-400 text-[10px] ml-1">
                      ৳ {v.compareAtPrice}
                    </span>
                  )}
                </p>
              </div>
              {isSelected && (
                <div className="w-5 h-5 rounded-full bg-[#DC5200] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

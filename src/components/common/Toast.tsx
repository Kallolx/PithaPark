import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-md w-11/12">
      <div className="bg-[#1E1E24] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/10 flex items-center justify-between gap-3 animate-in fade-in slide-in-from-top duration-200">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DC5200] animate-pulse" />
          <p className="text-sm font-medium text-amber-50">{message}</p>
        </div>
      </div>
    </div>
  );
};

"use client";

import { useState } from "react";

type Props = {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
};

export default function FlipCard({ front, back, className = "" }: Props) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      className={`perspective group block w-full ${className}`}
      aria-label="Kartı çevir"
    >
      <div
        className={`preserve-3d relative h-72 w-full transition-transform duration-500 sm:h-80 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-6 text-center shadow-md">
          <div className="text-xl font-semibold text-slate-800 sm:text-2xl">{front}</div>
          <p className="mt-6 text-xs uppercase tracking-wide text-indigo-500">
            Kartı çevirmek için tıkla
          </p>
        </div>
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 text-center shadow-md">
          <div className="text-lg text-slate-800 sm:text-xl">{back}</div>
          <p className="mt-6 text-xs uppercase tracking-wide text-amber-600">
            Geri çevir
          </p>
        </div>
      </div>
    </button>
  );
}

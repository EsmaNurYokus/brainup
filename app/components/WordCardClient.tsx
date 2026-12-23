"use client";

import { useState } from "react";
import FlipCard from "./FlipCard";

type Word = { id: number; ingilizce: string; turkce: string };

export default function WordCardClient({ words }: { words: Word[] }) {
  // Kelimeler sunucuda karıştırılmış gelir, bu yüzden ilk kelime zaten rastgeledir.
  const [idx, setIdx] = useState(0);

  if (words.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
        Henüz kelime eklenmemiş.
      </div>
    );
  }

  const w = words[idx];

  function rastgele() {
    if (words.length < 2) return;
    let yeni = idx;
    while (yeni === idx) yeni = Math.floor(Math.random() * words.length);
    setIdx(yeni);
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <FlipCard
        key={w.id}
        front={<span className="text-3xl font-bold text-indigo-700">{w.ingilizce}</span>}
        back={<span className="text-2xl font-semibold text-amber-700">{w.turkce}</span>}
      />
      <div className="flex justify-center">
        <button
          onClick={rastgele}
          className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Sonraki Kelime →
        </button>
      </div>
    </div>
  );
}

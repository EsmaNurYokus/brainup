"use client";

import { useState } from "react";
import FlipCard from "./FlipCard";

type Card = { id: number; onYuz: string; arkaYuz: string };

type Props = {
  cards: Card[];
  emptyText?: string;
};

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardViewer({ cards, emptyText }: Props) {
  const [list, setList] = useState(() => shuffle(cards));
  const [i, setI] = useState(0);

  if (list.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
        {emptyText ?? "Bu kategoride henüz kart bulunmuyor."}
      </div>
    );
  }

  const c = list[i];
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <FlipCard front={c.onYuz} back={c.arkaYuz} />
      <div className="flex items-center justify-between">
        <button
          onClick={() => setI((p) => Math.max(0, p - 1))}
          disabled={i === 0}
          className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          ← Önceki
        </button>
        <span className="text-sm text-slate-500">
          {i + 1} / {list.length}
        </span>
        {i + 1 < list.length ? (
          <button
            onClick={() => setI((p) => p + 1)}
            className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Sonraki →
          </button>
        ) : (
          <button
            onClick={() => {
              setList(shuffle(cards));
              setI(0);
            }}
            className="rounded-md bg-amber-500 px-4 py-2 font-medium text-white hover:bg-amber-600"
          >
            Yeniden Karıştır
          </button>
        )}
      </div>
    </div>
  );
}

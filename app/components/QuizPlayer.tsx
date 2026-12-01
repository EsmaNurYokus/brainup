"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Q = {
  id: number;
  soruMetni: string;
  sikA: string;
  sikB: string;
  sikC: string;
  sikD: string;
  dogruSik: "A" | "B" | "C" | "D";
};

type Props = {
  baslik: string;
  questions: Q[];
  backHref: string;
};

const HARFLER = ["A", "B", "C", "D"] as const;

export default function QuizPlayer({ baslik, questions, backHref }: Props) {
  const sorular = useMemo(() => questions.slice(0, 10), [questions]);
  const [idx, setIdx] = useState(0);
  const [secimler, setSecimler] = useState<(typeof HARFLER[number] | null)[]>(
    () => sorular.map(() => null),
  );
  const [bitti, setBitti] = useState(false);

  if (sorular.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-600">Bu pakette henüz soru bulunmuyor.</p>
        <Link href={backHref} className="mt-4 inline-block text-indigo-600 hover:underline">
          Geri dön
        </Link>
      </div>
    );
  }

  const aktif = sorular[idx];
  const aktifSecim = secimler[idx];

  function sec(h: typeof HARFLER[number]) {
    if (aktifSecim) return;
    const yeni = secimler.slice();
    yeni[idx] = h;
    setSecimler(yeni);
  }

  function sonraki() {
    if (idx + 1 < sorular.length) setIdx(idx + 1);
    else setBitti(true);
  }

  if (bitti) {
    const dogru = sorular.filter((s, i) => secimler[i] === s.dogruSik).length;
    const yanlis = sorular.length - dogru;
    const oran = Math.round((dogru / sorular.length) * 100);
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 text-center shadow">
          <p className="text-sm uppercase tracking-wide text-indigo-600">Sonuç</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800">{baslik}</h2>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-xs text-emerald-700">Doğru</p>
              <p className="text-3xl font-bold text-emerald-700">{dogru}</p>
            </div>
            <div className="rounded-xl bg-rose-50 p-4">
              <p className="text-xs text-rose-700">Yanlış</p>
              <p className="text-3xl font-bold text-rose-700">{yanlis}</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-xs text-amber-700">Başarı</p>
              <p className="text-3xl font-bold text-amber-700">%{oran}</p>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => {
                setIdx(0);
                setSecimler(sorular.map(() => null));
                setBitti(false);
              }}
              className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
            >
              Tekrar Çöz
            </button>
            <Link
              href={backHref}
              className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
            >
              Listeye Dön
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-slate-800">Detaylı Geri Bildirim</h3>
          <ol className="space-y-3">
            {sorular.map((s, i) => {
              const verilen = secimler[i];
              const dogruMu = verilen === s.dogruSik;
              const sikMap: Record<typeof HARFLER[number], string> = {
                A: s.sikA, B: s.sikB, C: s.sikC, D: s.sikD,
              };
              return (
                <li
                  key={s.id}
                  className={`rounded-xl border p-4 ${
                    dogruMu
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-rose-200 bg-rose-50"
                  }`}
                >
                  <p className="font-medium text-slate-800">
                    {i + 1}. {s.soruMetni}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    Doğru cevap: <strong>{s.dogruSik}.</strong> {sikMap[s.dogruSik]}
                  </p>
                  <p className="text-sm text-slate-600">
                    Senin cevabın:{" "}
                    {verilen ? (
                      <span className={dogruMu ? "text-emerald-700" : "text-rose-700"}>
                        <strong>{verilen}.</strong> {sikMap[verilen]}
                      </span>
                    ) : (
                      <span className="text-slate-500">Boş bıraktın</span>
                    )}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Soru <strong>{idx + 1}</strong> / {sorular.length}
        </p>
        <Link href={backHref} className="text-sm text-slate-500 hover:text-indigo-600">
          ← Geri
        </Link>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-indigo-500 transition-all"
          style={{ width: `${((idx + 1) / sorular.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">{aktif.soruMetni}</h2>
        <div className="mt-5 grid gap-2">
          {HARFLER.map((h) => {
            const text = aktif[`sik${h}` as `sikA` | `sikB` | `sikC` | `sikD`];
            const secili = aktifSecim === h;
            const dogru = aktif.dogruSik === h;
            let cls = "border-slate-200 bg-white hover:bg-slate-50";
            if (aktifSecim) {
              if (dogru) cls = "border-emerald-300 bg-emerald-50";
              else if (secili) cls = "border-rose-300 bg-rose-50";
              else cls = "border-slate-200 bg-white opacity-60";
            }
            return (
              <button
                key={h}
                onClick={() => sec(h)}
                disabled={!!aktifSecim}
                className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition ${cls}`}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                  {h}
                </span>
                <span className="text-slate-800">{text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={sonraki}
          disabled={!aktifSecim}
          className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {idx + 1 === sorular.length ? "Bitir" : "Sonraki"}
        </button>
      </div>
    </div>
  );
}

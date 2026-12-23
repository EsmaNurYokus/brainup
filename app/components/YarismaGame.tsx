"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { shuffle } from "@/app/lib/shuffle";

type Q = {
  id: number;
  soruMetni: string;
  sikA: string;
  sikB: string;
  sikC: string;
  sikD: string;
  dogruSik: "A" | "B" | "C" | "D";
};

type Pack = { id: number; baslik: string; questions: Q[] };

type Setup = { oyuncular: string[]; packId: number };

// Kurulum, YarismaSetup tarafından oyuna geçmeden önce yazılır ve oyun boyunca değişmez.
const abone = () => () => {};

function kurulumuOku(): string {
  try {
    return sessionStorage.getItem("brainup_yarisma") ?? "";
  } catch {
    return "";
  }
}

function kurulumuCoz(ham: string | null): Setup | null {
  if (!ham) return null;
  try {
    return JSON.parse(ham) as Setup;
  } catch {
    return null;
  }
}

export default function YarismaGame({ packs }: { packs: Pack[] }) {
  const router = useRouter();
  // Sunucuda null, tarayıcıda kayıtlı kurulum (yoksa boş metin)
  const ham = useSyncExternalStore(abone, kurulumuOku, () => null);
  const setup = useMemo(() => kurulumuCoz(ham), [ham]);
  const [tur, setTur] = useState(0); // hangi sorudayız
  const [secim, setSecim] = useState<"A" | "B" | "C" | "D" | null>(null);
  const [puanlar, setPuanlar] = useState<number[]>([]);
  const [bitti, setBitti] = useState(false);

  useEffect(() => {
    if (ham !== null && !setup) router.replace("/yarisma");
  }, [ham, setup, router]);

  const pack = useMemo(() => {
    if (!setup) return null;
    return packs.find((p) => p.id === setup.packId) ?? null;
  }, [packs, setup]);

  const sorular = useMemo(() => {
    if (!pack || !setup) return [] as Q[];
    const toplamSoru = setup.oyuncular.length * 5; // her oyuncuya 5 soru hedef
    return shuffle(pack.questions).slice(0, Math.min(toplamSoru, pack.questions.length));
  }, [pack, setup]);

  if (!setup) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-slate-600">Hazırlanıyor...</p>
      </div>
    );
  }
  if (!pack || sorular.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-slate-600">Paket bulunamadı veya soru yok.</p>
        <Link href="/yarisma" className="mt-4 inline-block text-indigo-600 hover:underline">
          Geri dön
        </Link>
      </div>
    );
  }

  const aktifOyuncuIdx = tur % setup.oyuncular.length;
  const soru = sorular[tur];

  function cevapla(h: "A" | "B" | "C" | "D") {
    if (secim) return;
    setSecim(h);
    if (h === soru.dogruSik) {
      const yeni = puanlar.slice();
      yeni[aktifOyuncuIdx] = (yeni[aktifOyuncuIdx] ?? 0) + 10;
      setPuanlar(yeni);
    }
  }

  function sonraki() {
    if (tur + 1 < sorular.length) {
      setTur(tur + 1);
      setSecim(null);
    } else {
      setBitti(true);
    }
  }

  if (bitti) {
    const siralama = setup.oyuncular
      .map((isim, i) => ({ isim, puan: puanlar[i] ?? 0 }))
      .sort((a, b) => b.puan - a.puan);
    const kazanan = siralama[0];

    function yenidenOyna() {
      router.push("/yarisma");
    }

    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-8 text-center shadow">
          <p className="text-6xl">🏆</p>
          <h2 className="mt-4 text-2xl font-bold text-slate-800">
            Kazanan: {kazanan.isim}
          </h2>
          <p className="mt-1 text-slate-600">Tebrikler! {kazanan.puan} puan.</p>
        </div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Skor Tablosu</h3>
          <ol className="space-y-2">
            {siralama.map((s, i) => (
              <li
                key={s.isim}
                className={`flex items-center justify-between rounded-lg px-4 py-3 ${
                  i === 0 ? "bg-amber-50" : "bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-bold text-slate-700">
                    {i + 1}
                  </span>
                  <span className="font-medium text-slate-800">{s.isim}</span>
                </span>
                <span className="text-lg font-bold text-indigo-600">{s.puan}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={yenidenOyna}
            className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Yeni Oyun
          </button>
          <Link
            href="/"
            className="rounded-md border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-50"
          >
            Ana Sayfa
          </Link>
        </div>
      </div>
    );
  }

  const oyuncuPuanlari = setup.oyuncular.map((isim, i) => ({ isim, puan: puanlar[i] ?? 0 }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm text-slate-500">
        Paket: <strong>{pack.baslik}</strong> • Soru {tur + 1}/{sorular.length}
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-rose-500 transition-all"
          style={{ width: `${((tur + 1) / sorular.length) * 100}%` }}
        />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-4">
        {oyuncuPuanlari.map((o, i) => (
          <div
            key={o.isim}
            className={`rounded-lg border px-3 py-2 text-sm ${
              i === aktifOyuncuIdx
                ? "border-rose-400 bg-rose-50 font-semibold text-rose-700"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            <p className="truncate">{o.isim}</p>
            <p className="text-xs text-slate-500">{o.puan} puan</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border-2 border-rose-300 bg-white p-6 shadow">
        <p className="text-sm text-rose-700">
          Sıra: <strong>{setup.oyuncular[aktifOyuncuIdx]}</strong>
        </p>
        <h2 className="mt-2 text-xl font-semibold text-slate-800">
          {soru.soruMetni}
        </h2>
        <div className="mt-5 grid gap-2">
          {(["A", "B", "C", "D"] as const).map((h) => {
            const text = soru[`sik${h}` as "sikA" | "sikB" | "sikC" | "sikD"];
            const secili = secim === h;
            const dogru = soru.dogruSik === h;
            let cls = "border-slate-200 bg-white hover:bg-slate-50";
            if (secim) {
              if (dogru) cls = "border-emerald-300 bg-emerald-50";
              else if (secili) cls = "border-rose-300 bg-rose-50";
              else cls = "border-slate-200 bg-white opacity-60";
            }
            return (
              <button
                key={h}
                onClick={() => cevapla(h)}
                disabled={!!secim}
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

      <div className="mt-5 flex justify-end">
        <button
          onClick={sonraki}
          disabled={!secim}
          className="rounded-md bg-rose-600 px-5 py-2 font-medium text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {tur + 1 === sorular.length ? "Bitir" : "Sonraki Oyuncu →"}
        </button>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type LightPack = {
  id: number;
  baslik: string;
  modul: "bilgi" | "genel_kultur" | "dil";
  kategori: string;
  zorluk: "kolay" | "orta" | "zor";
  tip: "hazir" | "topluluk";
  soruSayisi: number;
};

const MOD_AD: Record<LightPack["modul"], string> = {
  bilgi: "Bilgi",
  genel_kultur: "Genel Kültür",
  dil: "Dil",
};

export default function YarismaSetup({ packs }: { packs: LightPack[] }) {
  const [oyuncular, setOyuncular] = useState<string[]>(["", ""]);
  const [modul, setModul] = useState<LightPack["modul"] | "">("");
  const [packId, setPackId] = useState<string>("");
  const router = useRouter();

  const filtered = useMemo(
    () => packs.filter((p) => (modul ? p.modul === modul : true)),
    [packs, modul],
  );

  function setIsim(i: number, v: string) {
    const yeni = oyuncular.slice();
    yeni[i] = v;
    setOyuncular(yeni);
  }

  function ekle() {
    if (oyuncular.length >= 8) return;
    setOyuncular([...oyuncular, ""]);
  }
  function sil(i: number) {
    if (oyuncular.length <= 2) return;
    setOyuncular(oyuncular.filter((_, idx) => idx !== i));
  }

  function basla(e: React.FormEvent) {
    e.preventDefault();
    const isimler = oyuncular.map((o) => o.trim()).filter((o) => o.length > 0);
    if (isimler.length < 2) {
      alert("En az 2 oyuncu gerekli");
      return;
    }
    if (!packId) {
      alert("Lütfen bir quiz paketi seçin");
      return;
    }
    try {
      sessionStorage.setItem(
        "brainup_yarisma",
        JSON.stringify({ oyuncular: isimler, packId: Number(packId) }),
      );
    } catch {
      // ignore
    }
    router.push("/yarisma/oyun");
  }

  return (
    <form
      onSubmit={basla}
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-800">Oyuncular</h2>
        <p className="text-sm text-slate-500">2–8 kişi olabilir.</p>
        <div className="mt-3 space-y-2">
          {oyuncular.map((o, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                {i + 1}
              </span>
              <input
                value={o}
                onChange={(e) => setIsim(i, e.target.value)}
                placeholder={`Oyuncu ${i + 1}`}
                className="flex-1 rounded-md border border-slate-300 px-3 py-2"
              />
              {oyuncular.length > 2 && (
                <button
                  type="button"
                  onClick={() => sil(i)}
                  className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-600 hover:bg-slate-50"
                >
                  Sil
                </button>
              )}
            </div>
          ))}
        </div>
        {oyuncular.length < 8 && (
          <button
            type="button"
            onClick={ekle}
            className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
          >
            + Oyuncu Ekle
          </button>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800">Quiz Paketi</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <select
            value={modul}
            onChange={(e) => {
              setModul(e.target.value as LightPack["modul"] | "");
              setPackId("");
            }}
            className="rounded-md border border-slate-300 bg-white px-3 py-2"
          >
            <option value="">Modül: Tümü</option>
            <option value="bilgi">Bilgi</option>
            <option value="genel_kultur">Genel Kültür</option>
            <option value="dil">Dil</option>
          </select>
          <select
            value={packId}
            onChange={(e) => setPackId(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2"
          >
            <option value="">Paket seçin...</option>
            {filtered.map((p) => (
              <option key={p.id} value={p.id}>
                [{MOD_AD[p.modul]}] {p.baslik} ({p.zorluk})
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-rose-600 py-3 font-semibold text-white hover:bg-rose-700"
      >
        Yarışmayı Başlat 🏁
      </button>
    </form>
  );
}

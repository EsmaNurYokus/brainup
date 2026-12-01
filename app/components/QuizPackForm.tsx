"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import {
  createQuizPackAction,
  updateQuizPackAction,
  type QuizState,
} from "@/app/actions/quiz";

type Cat = { id: number; ad: string; modul: "bilgi" | "genel_kultur" | "dil" };

type Defaults = {
  id?: number;
  baslik?: string;
  modul?: "bilgi" | "genel_kultur" | "dil";
  categoryId?: number;
  zorluk?: "kolay" | "orta" | "zor";
};

export default function QuizPackForm({
  categories,
  defaults,
}: {
  categories: Cat[];
  defaults?: Defaults;
}) {
  const action = defaults?.id
    ? updateQuizPackAction.bind(null, defaults.id)
    : createQuizPackAction;
  const [state, formAction, pending] = useActionState<QuizState, FormData>(
    action,
    undefined,
  );

  const [modul, setModul] = useState<Defaults["modul"]>(defaults?.modul ?? "bilgi");
  const filteredCats = categories.filter((c) => c.modul === modul);

  useEffect(() => {
    // ensure selected category belongs to chosen module
  }, [modul]);

  const err = state?.errors;

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700">Paket Başlığı</label>
        <input
          name="baslik"
          defaultValue={defaults?.baslik}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {err?.baslik && <p className="mt-1 text-sm text-rose-600">{err.baslik[0]}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-slate-700">Modül</label>
          <select
            name="modul"
            value={modul}
            onChange={(e) => setModul(e.target.value as Defaults["modul"])}
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2"
          >
            <option value="bilgi">Bilgi</option>
            <option value="genel_kultur">Genel Kültür</option>
            <option value="dil">Dil</option>
          </select>
          {err?.modul && <p className="mt-1 text-sm text-rose-600">{err.modul[0]}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Kategori</label>
          <select
            name="categoryId"
            defaultValue={defaults?.categoryId}
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2"
          >
            <option value="">Seçin...</option>
            {filteredCats.map((c) => (
              <option key={c.id} value={c.id}>
                {c.ad}
              </option>
            ))}
          </select>
          {err?.categoryId && <p className="mt-1 text-sm text-rose-600">{err.categoryId[0]}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Zorluk</label>
          <select
            name="zorluk"
            defaultValue={defaults?.zorluk ?? "kolay"}
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2"
          >
            <option value="kolay">Kolay</option>
            <option value="orta">Orta</option>
            <option value="zor">Zor</option>
          </select>
          {err?.zorluk && <p className="mt-1 text-sm text-rose-600">{err.zorluk[0]}</p>}
        </div>
      </div>
      {state?.message && (
        <p className={`rounded-md px-3 py-2 text-sm ${state.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
          {state.message}
        </p>
      )}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {pending ? "Kaydediliyor..." : defaults?.id ? "Güncelle" : "Oluştur"}
        </button>
        <Link href="/hazirla" className="text-sm text-slate-600 hover:text-indigo-600">
          İptal
        </Link>
      </div>
    </form>
  );
}

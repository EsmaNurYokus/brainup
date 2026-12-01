"use client";

import { useActionState, useState } from "react";
import {
  createCategoryAction,
  createFlashcardAction,
  createWordAction,
  type AdminState,
} from "@/app/actions/admin";

function Notice({ state }: { state: AdminState }) {
  if (!state?.message) return null;
  return (
    <p
      className={`mt-3 rounded-md px-3 py-2 text-sm ${
        state.ok
          ? "bg-emerald-50 text-emerald-700"
          : "bg-rose-50 text-rose-700"
      }`}
    >
      {state.message}
    </p>
  );
}

export function CategoryCreateForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(
    createCategoryAction,
    undefined,
  );
  const [key, setKey] = useState(0);
  return (
    <form
      key={key}
      action={async (fd) => {
        await action(fd);
        setKey((k) => k + 1);
      }}
      className="grid gap-3 sm:grid-cols-[1fr_180px_auto]"
    >
      <input
        name="ad"
        placeholder="Kategori adı"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <select
        name="modul"
        defaultValue="bilgi"
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
      >
        <option value="bilgi">Bilgi</option>
        <option value="genel_kultur">Genel Kültür</option>
        <option value="dil">Dil</option>
      </select>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Ekle
      </button>
      <div className="sm:col-span-3">
        <Notice state={state} />
      </div>
    </form>
  );
}

type Cat = { id: number; ad: string; modul: "bilgi" | "genel_kultur" | "dil" };

export function FlashcardCreateForm({ categories }: { categories: Cat[] }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(
    createFlashcardAction,
    undefined,
  );
  const [key, setKey] = useState(0);
  return (
    <form
      key={key}
      action={async (fd) => {
        await action(fd);
        setKey((k) => k + 1);
      }}
      className="space-y-3"
    >
      <select
        name="categoryId"
        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm sm:w-72"
        required
        defaultValue=""
      >
        <option value="" disabled>
          Kategori seçin...
        </option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            [{c.modul === "bilgi" ? "Bilgi" : "Genel Kültür"}] {c.ad}
          </option>
        ))}
      </select>
      <input
        name="onYuz"
        placeholder="Ön yüz (soru/başlık)"
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <textarea
        name="arkaYuz"
        placeholder="Arka yüz (cevap/açıklama)"
        rows={2}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Kart Ekle
      </button>
      <Notice state={state} />
    </form>
  );
}

export function WordCreateForm() {
  const [state, action, pending] = useActionState<AdminState, FormData>(
    createWordAction,
    undefined,
  );
  const [key, setKey] = useState(0);
  return (
    <form
      key={key}
      action={async (fd) => {
        await action(fd);
        setKey((k) => k + 1);
      }}
      className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
    >
      <input
        name="ingilizce"
        placeholder="İngilizce"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <input
        name="turkce"
        placeholder="Türkçe"
        className="rounded-md border border-slate-300 px-3 py-2 text-sm"
        required
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Ekle
      </button>
      <div className="sm:col-span-3">
        <Notice state={state} />
      </div>
    </form>
  );
}

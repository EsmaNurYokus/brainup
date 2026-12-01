"use client";

import { useActionState, useState } from "react";
import { sendContactAction, type ContactState } from "@/app/actions/contact";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContactAction,
    undefined,
  );
  const [key, setKey] = useState(0);
  const err = state?.errors;

  return (
    <form
      key={key}
      action={async (fd) => {
        await action(fd);
        if (!err) setKey((k) => k + 1);
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700">Ad Soyad</label>
        <input
          name="adSoyad"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {err?.adSoyad && <p className="mt-1 text-sm text-rose-600">{err.adSoyad[0]}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">E-posta</label>
        <input
          type="email"
          name="email"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {err?.email && <p className="mt-1 text-sm text-rose-600">{err.email[0]}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Konu</label>
        <input
          name="konu"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {err?.konu && <p className="mt-1 text-sm text-rose-600">{err.konu[0]}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Mesaj</label>
        <textarea
          name="mesaj"
          rows={5}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {err?.mesaj && <p className="mt-1 text-sm text-rose-600">{err.mesaj[0]}</p>}
      </div>
      {state?.message && (
        <p className={`rounded-md px-3 py-2 text-sm ${state.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Gönderiliyor..." : "Gönder"}
      </button>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  loginAction,
  signupAction,
  updateProfileAction,
  type AuthState,
} from "@/app/actions/auth";

type Field = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
};

function FieldRow({
  field,
  errors,
}: {
  field: Field;
  errors?: Record<string, string[]>;
}) {
  const err = errors?.[field.name]?.[0];
  return (
    <div>
      <label
        htmlFor={field.name}
        className="block text-sm font-medium text-slate-700"
      >
        {field.label}
      </label>
      <input
        id={field.name}
        name={field.name}
        type={field.type ?? "text"}
        placeholder={field.placeholder}
        defaultValue={field.defaultValue}
        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
      {err && <p className="mt-1 text-sm text-rose-600">{err}</p>}
    </div>
  );
}

export function SignupForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    signupAction,
    undefined,
  );
  return (
    <form action={action} className="space-y-4">
      <FieldRow
        field={{ name: "adSoyad", label: "Ad Soyad", placeholder: "Adınız Soyadınız" }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "email", label: "E-posta", type: "email", placeholder: "ornek@brainup.com" }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "sifre", label: "Şifre", type: "password" }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "sifreTekrar", label: "Şifre (Tekrar)", type: "password" }}
        errors={state?.errors}
      />
      {state?.message && (
        <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-indigo-600 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Kayıt yapılıyor..." : "Kayıt Ol"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Hesabın var mı?{" "}
        <Link href="/giris" className="text-indigo-600 hover:underline">
          Giriş Yap
        </Link>
      </p>
    </form>
  );
}

export function LoginForm() {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    loginAction,
    undefined,
  );
  return (
    <form action={action} className="space-y-4">
      <FieldRow
        field={{ name: "email", label: "E-posta", type: "email" }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "sifre", label: "Şifre", type: "password" }}
        errors={state?.errors}
      />
      {state?.message && (
        <p className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-md bg-indigo-600 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {pending ? "Giriş yapılıyor..." : "Giriş Yap"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Hesabın yok mu?{" "}
        <Link href="/kayit" className="text-indigo-600 hover:underline">
          Kayıt Ol
        </Link>
      </p>
    </form>
  );
}

export function ProfileForm({
  defaults,
}: {
  defaults: { adSoyad: string; email: string };
}) {
  const [state, action, pending] = useActionState<AuthState, FormData>(
    updateProfileAction,
    undefined,
  );
  return (
    <form action={action} className="space-y-4">
      <FieldRow
        field={{ name: "adSoyad", label: "Ad Soyad", defaultValue: defaults.adSoyad }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "email", label: "E-posta", type: "email", defaultValue: defaults.email }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "yeniSifre", label: "Yeni Şifre (opsiyonel)", type: "password" }}
        errors={state?.errors}
      />
      <FieldRow
        field={{ name: "yeniSifreTekrar", label: "Yeni Şifre (Tekrar)", type: "password" }}
        errors={state?.errors}
      />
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
        {pending ? "Kaydediliyor..." : "Güncelle"}
      </button>
    </form>
  );
}

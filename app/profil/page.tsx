import { requireUser } from "@/app/lib/dal";
import { ProfileForm } from "@/app/components/AuthForm";

export const metadata = { title: "Profil — BrainUp" };

export default async function ProfilPage() {
  const me = await requireUser();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-800">Profil</h1>
      <p className="mt-1 text-sm text-slate-500">
        Hesap bilgilerini güncelleyebilirsin.
      </p>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <ProfileForm
          defaults={{ adSoyad: me.adSoyad, email: me.email }}
        />
      </div>
      <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        Kayıt tarihi:{" "}
        <strong>
          {new Date(me.createdAt).toLocaleDateString("tr-TR")}
        </strong>
        {" • "} Rol: <strong>{me.rol}</strong>
      </div>
    </div>
  );
}

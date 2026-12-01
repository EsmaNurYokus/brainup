import { redirect } from "next/navigation";
import { getCurrentUser } from "@/app/lib/dal";
import { SignupForm } from "@/app/components/AuthForm";

export const metadata = { title: "Kayıt Ol — BrainUp" };

export default async function KayitPage() {
  const user = await getCurrentUser();
  if (user) redirect("/");
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-slate-800">
          Kayıt Ol
        </h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Ücretsiz hesabını oluştur ve topluluğa katıl.
        </p>
        <div className="mt-6">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/app/lib/dal";
import { LoginForm } from "@/app/components/AuthForm";

export const metadata = { title: "Giriş Yap — BrainUp" };

export default async function GirisPage() {
  const user = await getCurrentUser();
  if (user) redirect("/");
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-slate-800">
          Giriş Yap
        </h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Hesabınla giriş yap ve quiz hazırlamaya başla.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

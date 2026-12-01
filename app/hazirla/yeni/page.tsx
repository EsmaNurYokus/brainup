import Link from "next/link";
import { requireUser } from "@/app/lib/dal";
import { prisma } from "@/app/lib/db";
import QuizPackForm from "@/app/components/QuizPackForm";

export const metadata = { title: "Yeni Quiz Paketi — BrainUp" };

export default async function Page() {
  await requireUser();
  const categories = await prisma.category.findMany({ orderBy: { ad: "asc" } });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-2 text-sm text-slate-500">
        <Link href="/hazirla" className="hover:text-indigo-600">
          Paketlerim
        </Link>{" "}
        / <span className="text-slate-700">Yeni Paket</span>
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">Yeni Quiz Paketi</h1>
      <p className="mt-1 text-sm text-slate-600">
        Önce paketi oluştur, sonra soru ekleme ekranına yönlendirileceksin.
      </p>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <QuizPackForm categories={categories} />
      </div>
    </div>
  );
}

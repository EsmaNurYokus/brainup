import Link from "next/link";
import { prisma } from "@/app/lib/db";

export const metadata = { title: "Dil — BrainUp" };

export default async function Page() {
  const [wordCount, quizCount] = await Promise.all([
    prisma.word.count(),
    prisma.quizPack.count({ where: { modul: "dil" } }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-amber-600">
          Modül
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Dil (İngilizce)</h1>
        <p className="mt-2 text-slate-600">
          Kelimelik ile İngilizce kelime kartları çalış veya çoktan seçmeli
          testlerle pratik yap.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/dil/kelimelik"
          className="group rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-8 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="text-5xl">🔤</div>
          <h2 className="mt-4 text-xl font-bold text-slate-800">Kelimelik</h2>
          <p className="mt-2 text-sm text-slate-600">
            Rastgele bir İngilizce kelime kartı gör, tıkla ve Türkçe karşılığını öğren.
          </p>
          <p className="mt-3 text-xs text-amber-700">{wordCount} kelime mevcut</p>
          <span className="mt-4 inline-block text-sm font-medium text-amber-700 group-hover:underline">
            Çalışmaya başla →
          </span>
        </Link>

        <Link
          href="/dil/quiz"
          className="group rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-white p-8 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="text-5xl">📝</div>
          <h2 className="mt-4 text-xl font-bold text-slate-800">İngilizce Testler</h2>
          <p className="mt-2 text-sm text-slate-600">
            Hazır ve topluluk testleriyle kelime bilgini ölç. Her test 10 sorudan oluşur.
          </p>
          <p className="mt-3 text-xs text-indigo-700">{quizCount} test mevcut</p>
          <span className="mt-4 inline-block text-sm font-medium text-indigo-700 group-hover:underline">
            Testleri gör →
          </span>
        </Link>
      </div>
    </div>
  );
}

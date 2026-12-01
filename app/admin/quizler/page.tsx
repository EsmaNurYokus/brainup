import Link from "next/link";
import { prisma } from "@/app/lib/db";
import { MODUL_AD, ZORLUK_AD } from "@/app/lib/modules";
import {
  deleteQuizPackAction,
  toggleQuizTipAction,
} from "@/app/actions/admin";

export const metadata = { title: "Quizler — Yönetici" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tip?: string }>;
}) {
  const sp = await searchParams;
  const tipFilter = sp.tip === "topluluk" || sp.tip === "hazir" ? sp.tip : undefined;
  const packs = await prisma.quizPack.findMany({
    where: tipFilter ? { tip: tipFilter } : {},
    include: {
      category: true,
      olusturan: { select: { adSoyad: true } },
      _count: { select: { questions: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quiz Paketleri</h1>
          <p className="mt-1 text-sm text-slate-500">{packs.length} paket</p>
        </div>
        <div className="flex gap-2 text-sm">
          <Link
            href="/admin/quizler"
            className={`rounded-md px-3 py-1.5 ${
              !tipFilter ? "bg-indigo-600 text-white" : "border border-slate-300"
            }`}
          >
            Tümü
          </Link>
          <Link
            href="/admin/quizler?tip=hazir"
            className={`rounded-md px-3 py-1.5 ${
              tipFilter === "hazir" ? "bg-indigo-600 text-white" : "border border-slate-300"
            }`}
          >
            Hazır
          </Link>
          <Link
            href="/admin/quizler?tip=topluluk"
            className={`rounded-md px-3 py-1.5 ${
              tipFilter === "topluluk" ? "bg-indigo-600 text-white" : "border border-slate-300"
            }`}
          >
            Topluluk
          </Link>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">Başlık</th>
              <th className="px-3 py-2">Modül / Kategori</th>
              <th className="px-3 py-2">Zorluk</th>
              <th className="px-3 py-2">Tip</th>
              <th className="px-3 py-2">Yazar</th>
              <th className="px-3 py-2">Soru</th>
              <th className="px-3 py-2 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {packs.map((p) => {
              const sil = deleteQuizPackAction.bind(null, p.id);
              const toggle = toggleQuizTipAction.bind(null, p.id);
              return (
                <tr key={p.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-800">{p.baslik}</td>
                  <td className="px-3 py-2 text-slate-600">
                    {MODUL_AD[p.modul]} / {p.category.ad}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{ZORLUK_AD[p.zorluk]}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        p.tip === "hazir"
                          ? "bg-indigo-50 text-indigo-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {p.tip}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-500">
                    {p.olusturan?.adSoyad ?? "—"}
                  </td>
                  <td className="px-3 py-2 text-slate-500">{p._count.questions}</td>
                  <td className="px-3 py-2">
                    <div className="flex justify-end gap-2">
                      <form action={toggle}>
                        <button
                          type="submit"
                          className="rounded-md border border-slate-300 px-2 py-1 text-xs hover:bg-slate-50"
                        >
                          {p.tip === "hazir" ? "Topluluğa al" : "Hazır yap"}
                        </button>
                      </form>
                      <form action={sil}>
                        <button
                          type="submit"
                          className="rounded-md border border-rose-300 px-2 py-1 text-xs text-rose-700 hover:bg-rose-50"
                        >
                          Sil
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

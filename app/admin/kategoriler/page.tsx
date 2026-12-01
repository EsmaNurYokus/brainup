import { prisma } from "@/app/lib/db";
import { MODUL_AD } from "@/app/lib/modules";
import { deleteCategoryAction } from "@/app/actions/admin";
import { CategoryCreateForm } from "@/app/components/AdminForms";

export const metadata = { title: "Kategoriler — Yönetici" };

export default async function Page() {
  const cats = await prisma.category.findMany({
    include: { _count: { select: { flashcards: true, quizPacks: true } } },
    orderBy: [{ modul: "asc" }, { ad: "asc" }],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Kategoriler</h1>
        <p className="mt-1 text-sm text-slate-500">{cats.length} kategori</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-800">Yeni Kategori</h2>
        <CategoryCreateForm />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">Ad</th>
              <th className="px-3 py-2">Modül</th>
              <th className="px-3 py-2">Kart Sayısı</th>
              <th className="px-3 py-2">Quiz Sayısı</th>
              <th className="px-3 py-2 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {cats.map((c) => {
              const sil = deleteCategoryAction.bind(null, c.id);
              return (
                <tr key={c.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-800">{c.ad}</td>
                  <td className="px-3 py-2 text-slate-600">{MODUL_AD[c.modul]}</td>
                  <td className="px-3 py-2 text-slate-500">{c._count.flashcards}</td>
                  <td className="px-3 py-2 text-slate-500">{c._count.quizPacks}</td>
                  <td className="px-3 py-2">
                    <form action={sil} className="flex justify-end">
                      <button
                        type="submit"
                        className="rounded-md border border-rose-300 px-2 py-1 text-xs text-rose-700 hover:bg-rose-50"
                      >
                        Sil
                      </button>
                    </form>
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

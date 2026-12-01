import { prisma } from "@/app/lib/db";
import { deleteWordAction } from "@/app/actions/admin";
import { WordCreateForm } from "@/app/components/AdminForms";

export const metadata = { title: "Kelimeler — Yönetici" };

export default async function Page() {
  const words = await prisma.word.findMany({ orderBy: { ingilizce: "asc" } });
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Kelimeler (Dil)</h1>
        <p className="mt-1 text-sm text-slate-500">{words.length} kelime</p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-800">Yeni Kelime</h2>
        <WordCreateForm />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">İngilizce</th>
              <th className="px-3 py-2">Türkçe</th>
              <th className="px-3 py-2 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {words.map((w) => {
              const sil = deleteWordAction.bind(null, w.id);
              return (
                <tr key={w.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-800">{w.ingilizce}</td>
                  <td className="px-3 py-2 text-slate-600">{w.turkce}</td>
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

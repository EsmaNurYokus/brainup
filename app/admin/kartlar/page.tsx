import { prisma } from "@/app/lib/db";
import { MODUL_AD } from "@/app/lib/modules";
import { deleteFlashcardAction } from "@/app/actions/admin";
import { FlashcardCreateForm } from "@/app/components/AdminForms";

export const metadata = { title: "Bilgi Kartları — Yönetici" };

export default async function Page() {
  const [categories, cards] = await Promise.all([
    prisma.category.findMany({
      where: { modul: { in: ["bilgi", "genel_kultur"] } },
      orderBy: [{ modul: "asc" }, { ad: "asc" }],
    }),
    prisma.flashcard.findMany({
      include: { category: true },
      orderBy: { id: "desc" },
      take: 50,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Bilgi Kartları</h1>
        <p className="mt-1 text-sm text-slate-500">
          Bilgi ve Genel Kültür modülleri için kartlar. Son 50 kart listelenir.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-800">Yeni Kart</h2>
        <FlashcardCreateForm categories={categories} />
      </div>

      <div className="grid gap-3">
        {cards.map((c) => {
          const sil = deleteFlashcardAction.bind(null, c.id);
          return (
            <div
              key={c.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">
                    {MODUL_AD[c.category.modul]} / {c.category.ad}
                  </p>
                  <p className="mt-1 font-medium text-slate-800">{c.onYuz}</p>
                  <p className="mt-1 text-sm text-slate-600">{c.arkaYuz}</p>
                </div>
                <form action={sil}>
                  <button
                    type="submit"
                    className="rounded-md border border-rose-300 px-2 py-1 text-xs text-rose-700 hover:bg-rose-50"
                  >
                    Sil
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

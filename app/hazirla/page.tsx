import Link from "next/link";
import { requireUser } from "@/app/lib/dal";
import { prisma } from "@/app/lib/db";
import { MODUL_AD, ZORLUK_AD } from "@/app/lib/modules";

export const metadata = { title: "Hazırla — BrainUp" };

export default async function Page() {
  const me = await requireUser();
  const packs = await prisma.quizPack.findMany({
    where: { olusturanId: me.id, tip: "topluluk" },
    include: {
      category: true,
      _count: { select: { questions: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Paketlerim</h1>
          <p className="mt-1 text-sm text-slate-600">
            Hazırladığın topluluk quiz paketlerini yönet.
          </p>
        </div>
        <Link
          href="/hazirla/yeni"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Yeni Paket
        </Link>
      </div>

      <div className="mt-6">
        {packs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-600">Henüz bir paket oluşturmadın.</p>
            <Link
              href="/hazirla/yeni"
              className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              İlk paketini oluştur
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packs.map((p) => {
              const yeterli = p._count.questions >= 10;
              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-2 flex items-center gap-2 text-xs">
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700">
                      {MODUL_AD[p.modul]}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
                      {p.category.ad}
                    </span>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                      {ZORLUK_AD[p.zorluk]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800">{p.baslik}</h3>
                  <p
                    className={`mt-1 text-xs ${
                      yeterli ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {p._count.questions} soru {yeterli ? "✓ Yayında" : "(en az 10 gerekli)"}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Link
                      href={`/hazirla/${p.id}/duzenle`}
                      className="flex-1 rounded-md bg-indigo-600 px-3 py-1.5 text-center text-sm font-medium text-white hover:bg-indigo-700"
                    >
                      Düzenle
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        💡 İpucu: Paketin topluluk listesinde görünmesi için en az 10 soru
        içermesi gerekir. Test çözülürken rastgele 10 soru seçilir.
      </p>
    </div>
  );
}

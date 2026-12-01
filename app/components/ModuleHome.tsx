import Link from "next/link";
import { prisma } from "@/app/lib/db";
import { MODUL_AD, MODUL_BASE, MODUL_RENK, slugifyKategori, type ModulKey } from "@/app/lib/modules";

export default async function ModuleHome({ modul }: { modul: ModulKey }) {
  const categories = await prisma.category.findMany({
    where: { modul },
    orderBy: { ad: "asc" },
    include: { _count: { select: { flashcards: true } } },
  });
  const base = MODUL_BASE[modul];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8">
        <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
          Modül
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          {MODUL_AD[modul]}
        </h1>
        <p className="mt-2 text-slate-600">
          Bilgi kartlarıyla pekiştir veya 10 soruluk testlerle kendini sına.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`${base}/quiz`}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            📝 Testler
          </Link>
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-800">
          Kategoriler (Bilgi Kartları)
        </h2>
        {categories.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
            Henüz kategori eklenmemiş.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`${base}/kart/${slugifyKategori(c.ad)}-${c.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`mb-3 inline-block rounded-lg bg-gradient-to-br px-2 py-1 text-xs font-medium text-white ${MODUL_RENK[modul]}`}
                >
                  {c._count.flashcards} kart
                </div>
                <h3 className="text-lg font-semibold text-slate-800">{c.ad}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Kategoriye ait kartları çalış.
                </p>
                <span className="mt-3 inline-block text-sm font-medium text-indigo-600 group-hover:underline">
                  Çalışmaya başla →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

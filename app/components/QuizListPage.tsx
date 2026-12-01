import Link from "next/link";
import { prisma } from "@/app/lib/db";
import { MODUL_AD, MODUL_BASE, ZORLUK_AD, type ModulKey } from "@/app/lib/modules";

type Props = {
  modul: ModulKey;
  searchParams: { tip?: string; zorluk?: string; q?: string; kategori?: string };
};

export default async function QuizListPage({ modul, searchParams }: Props) {
  const tip: "hazir" | "topluluk" =
    searchParams.tip === "topluluk" ? "topluluk" : "hazir";
  const zorluk = searchParams.zorluk as "kolay" | "orta" | "zor" | undefined;
  const q = searchParams.q?.trim() ?? "";
  const kategoriId = searchParams.kategori ? Number(searchParams.kategori) : undefined;

  const where = {
    modul,
    tip,
    ...(zorluk ? { zorluk } : {}),
    ...(kategoriId ? { categoryId: kategoriId } : {}),
    ...(q ? { baslik: { contains: q, mode: "insensitive" as const } } : {}),
  };

  const [packs, categories] = await Promise.all([
    prisma.quizPack.findMany({
      where,
      include: {
        category: true,
        _count: { select: { questions: true } },
        olusturan: { select: { adSoyad: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ where: { modul }, orderBy: { ad: "asc" } }),
  ]);

  const base = MODUL_BASE[modul];
  const buildHref = (next: Partial<Props["searchParams"]>) => {
    const params = new URLSearchParams();
    const merged = { tip, zorluk, q, kategori: kategoriId?.toString(), ...next };
    Object.entries(merged).forEach(([k, v]) => {
      if (v && String(v).length > 0) params.set(k, String(v));
    });
    return `${base}/quiz?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <nav className="mb-2 text-sm text-slate-500">
        <Link href={base} className="hover:text-indigo-600">
          {MODUL_AD[modul]}
        </Link>{" "}
        / <span className="text-slate-700">Quizler</span>
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">Testler</h1>

      {/* Tip tabs */}
      <div className="mt-5 flex gap-2 border-b border-slate-200">
        <Link
          href={buildHref({ tip: "hazir" })}
          className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
            tip === "hazir"
              ? "border-indigo-600 text-indigo-700"
              : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          Hazır Quizler
        </Link>
        <Link
          href={buildHref({ tip: "topluluk" })}
          className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
            tip === "topluluk"
              ? "border-indigo-600 text-indigo-700"
              : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
        >
          Topluluk Quizleri
        </Link>
      </div>

      {/* Filters */}
      <form className="mt-5 grid gap-3 sm:grid-cols-4" method="get">
        <input type="hidden" name="tip" value={tip} />
        <select
          name="zorluk"
          defaultValue={zorluk ?? ""}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Zorluk: Tümü</option>
          <option value="kolay">Kolay</option>
          <option value="orta">Orta</option>
          <option value="zor">Zor</option>
        </select>
        <select
          name="kategori"
          defaultValue={kategoriId?.toString() ?? ""}
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Kategori: Tümü</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.ad}
            </option>
          ))}
        </select>
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Quiz başlığı ara..."
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-1"
        />
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Filtrele
        </button>
      </form>

      <div className="mt-6">
        {packs.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
            {tip === "topluluk"
              ? "Bu modülde henüz topluluk quizi yok. İlk paylaşan sen ol!"
              : "Bu kritere uyan hazır quiz bulunamadı."}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packs.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-indigo-700">
                    {p.category.ad}
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
                    {ZORLUK_AD[p.zorluk]}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800">{p.baslik}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {p._count.questions} soru
                  {p.olusturan?.adSoyad && p.tip === "topluluk"
                    ? ` • ${p.olusturan.adSoyad}`
                    : ""}
                </p>
                <Link
                  href={`${base}/quiz/${p.id}`}
                  className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Oyna
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { prisma } from "@/app/lib/db";
import { MODUL_AD } from "@/app/lib/modules";

export const metadata = { title: "Yönetici Paneli — BrainUp" };

export default async function Page() {
  const [users, packs, toplulukPacks, flashcards, words, mesajlar, sonPacks] =
    await Promise.all([
      prisma.user.count(),
      prisma.quizPack.count(),
      prisma.quizPack.count({ where: { tip: "topluluk" } }),
      prisma.flashcard.count(),
      prisma.word.count(),
      prisma.contactMessage.count(),
      prisma.quizPack.findMany({
        where: { tip: "topluluk" },
        include: { olusturan: { select: { adSoyad: true } }, category: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const cards = [
    { label: "Toplam Kullanıcı", value: users, href: "/admin/kullanicilar" },
    { label: "Toplam Quiz", value: packs, href: "/admin/quizler" },
    { label: "Topluluk Quizleri", value: toplulukPacks, href: "/admin/quizler?tip=topluluk" },
    { label: "Bilgi Kartı", value: flashcards, href: "/admin/kartlar" },
    { label: "Kelime (EN-TR)", value: words, href: "/admin/kelimeler" },
    { label: "Mesajlar", value: mesajlar, href: "/admin/mesajlar" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Panel Özeti</h1>
      <p className="mt-1 text-sm text-slate-500">
        Sistemdeki içeriklerin genel görünümü.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <p className="text-xs uppercase tracking-wider text-slate-500">
              {c.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-slate-800">{c.value}</p>
          </Link>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Son Eklenen Topluluk Quizleri
        </h2>
        {sonPacks.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">Henüz topluluk quizi yok.</p>
        ) : (
          <table className="mt-3 w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-500">
              <tr>
                <th className="px-2 py-2">Paket</th>
                <th className="px-2 py-2">Modül / Kategori</th>
                <th className="px-2 py-2">Yazar</th>
                <th className="px-2 py-2">Tarih</th>
              </tr>
            </thead>
            <tbody>
              {sonPacks.map((p) => (
                <tr key={p.id} className="border-t border-slate-100">
                  <td className="px-2 py-2 font-medium text-slate-800">{p.baslik}</td>
                  <td className="px-2 py-2 text-slate-600">
                    {MODUL_AD[p.modul]} / {p.category.ad}
                  </td>
                  <td className="px-2 py-2 text-slate-600">
                    {p.olusturan?.adSoyad ?? "—"}
                  </td>
                  <td className="px-2 py-2 text-slate-500">
                    {new Date(p.createdAt).toLocaleDateString("tr-TR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

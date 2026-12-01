import { prisma } from "@/app/lib/db";
import YarismaSetup from "@/app/components/YarismaSetup";

export const metadata = { title: "Yarışma — BrainUp" };

export default async function Page() {
  const packs = await prisma.quizPack.findMany({
    where: { questions: { some: {} } },
    include: {
      category: true,
      _count: { select: { questions: true } },
    },
    orderBy: [{ modul: "asc" }, { baslik: "asc" }],
  });
  const lightPacks = packs.map((p) => ({
    id: p.id,
    baslik: p.baslik,
    modul: p.modul,
    kategori: p.category.ad,
    zorluk: p.zorluk,
    tip: p.tip,
    soruSayisi: p._count.questions,
  }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-6">
        <p className="text-sm font-medium uppercase tracking-wider text-rose-600">
          Yarışma Modu
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Arkadaşlarınla Yarış
        </h1>
        <p className="mt-2 text-slate-600">
          Tek bir cihazda sırayla oynayın. Her oyuncuya birer soru gelir, doğru
          cevaplar 10 puan kazandırır. Sonuçlar tarayıcıda kalır — sunucuya
          kaydedilmez.
        </p>
      </header>
      <YarismaSetup packs={lightPacks} />
    </div>
  );
}

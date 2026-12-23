import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/db";
import FlashcardViewer from "@/app/components/FlashcardViewer";
import { MODUL_AD, MODUL_BASE, type ModulKey } from "@/app/lib/modules";
import { shuffle } from "@/app/lib/shuffle";

export default async function KartPage({
  modul,
  slug,
}: {
  modul: ModulKey;
  slug: string;
}) {
  const match = slug.match(/-(\d+)$/);
  const categoryId = match ? Number(match[1]) : NaN;
  if (!categoryId) notFound();
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    include: { flashcards: true },
  });
  if (!category || category.modul !== modul) notFound();

  const base = MODUL_BASE[modul];
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href={base} className="hover:text-indigo-600">
          {MODUL_AD[modul]}
        </Link>{" "}
        / <span className="text-slate-700">{category.ad}</span>
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">
        {category.ad}{" "}
        <span className="text-sm font-normal text-slate-500">
          ({category.flashcards.length} kart)
        </span>
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Karta bak, düşün ve cevap için karta tıkla.
      </p>
      <div className="mt-8">
        <FlashcardViewer cards={shuffle(category.flashcards)} />
      </div>
    </div>
  );
}

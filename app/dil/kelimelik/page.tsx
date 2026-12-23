import Link from "next/link";
import { prisma } from "@/app/lib/db";
import WordCardClient from "@/app/components/WordCardClient";
import { shuffle } from "@/app/lib/shuffle";

export const metadata = { title: "Kelimelik — BrainUp" };

export default async function Page() {
  const words = await prisma.word.findMany({ orderBy: { id: "asc" } });
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-2 text-sm text-slate-500">
        <Link href="/dil" className="hover:text-indigo-600">
          Dil
        </Link>{" "}
        / <span className="text-slate-700">Kelimelik</span>
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">Kelimelik</h1>
      <p className="mt-1 text-sm text-slate-600">
        Karta tıkla — Türkçesi karşına çıkar. &quot;Sonraki Kelime&quot; ile rastgele yeni bir
        kelimeye geç.
      </p>
      <div className="mt-8">
        <WordCardClient words={shuffle(words)} />
      </div>
    </div>
  );
}

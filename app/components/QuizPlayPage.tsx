import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/db";
import QuizPlayer from "@/app/components/QuizPlayer";
import { MODUL_AD, MODUL_BASE, type ModulKey } from "@/app/lib/modules";

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default async function QuizPlayPage({
  modul,
  id,
}: {
  modul: ModulKey;
  id: string;
}) {
  const packId = Number(id);
  if (!packId) notFound();
  const pack = await prisma.quizPack.findUnique({
    where: { id: packId },
    include: { questions: true, category: true },
  });
  if (!pack || pack.modul !== modul) notFound();

  const sorular = shuffle(pack.questions).slice(0, 10);
  const base = MODUL_BASE[modul];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="mb-2 text-sm text-slate-500">
        <Link href={base} className="hover:text-indigo-600">
          {MODUL_AD[modul]}
        </Link>{" "}
        /{" "}
        <Link href={`${base}/quiz`} className="hover:text-indigo-600">
          Quizler
        </Link>{" "}
        / <span className="text-slate-700">{pack.baslik}</span>
      </nav>
      <h1 className="text-2xl font-bold text-slate-800">{pack.baslik}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {pack.category.ad} • {pack.zorluk}
      </p>
      <div className="mt-8">
        <QuizPlayer
          baslik={pack.baslik}
          questions={sorular}
          backHref={`${base}/quiz`}
        />
      </div>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/app/lib/dal";
import { prisma } from "@/app/lib/db";
import QuizPackForm from "@/app/components/QuizPackForm";
import QuestionEditor from "@/app/components/QuestionEditor";
import { deleteQuizPackAction } from "@/app/actions/quiz";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const me = await requireUser();
  const { id } = await params;
  const packId = Number(id);
  if (!packId) notFound();
  const pack = await prisma.quizPack.findUnique({
    where: { id: packId },
    include: { questions: { orderBy: { id: "asc" } } },
  });
  if (!pack) notFound();
  if (pack.olusturanId !== me.id && me.rol !== "admin") notFound();

  const categories = await prisma.category.findMany({ orderBy: { ad: "asc" } });
  const deleteAction = deleteQuizPackAction.bind(null, packId);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-2 text-sm text-slate-500">
        <Link href="/hazirla" className="hover:text-indigo-600">
          Paketlerim
        </Link>{" "}
        / <span className="text-slate-700">{pack.baslik}</span>
      </nav>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Paketi Düzenle</h1>
        <form action={deleteAction}>
          <button
            type="submit"
            className="rounded-md border border-rose-300 px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50"
          >
            Paketi Sil
          </button>
        </form>
      </div>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">Paket Bilgileri</h2>
        <QuizPackForm
          categories={categories}
          defaults={{
            id: pack.id,
            baslik: pack.baslik,
            modul: pack.modul,
            categoryId: pack.categoryId,
            zorluk: pack.zorluk,
          }}
        />
      </section>

      <section className="mt-8">
        <QuestionEditor packId={pack.id} initial={pack.questions} />
      </section>
    </div>
  );
}

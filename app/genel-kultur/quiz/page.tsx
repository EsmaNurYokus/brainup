import QuizListPage from "@/app/components/QuizListPage";

export const metadata = { title: "Genel Kültür Quizleri — BrainUp" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tip?: string; zorluk?: string; q?: string; kategori?: string }>;
}) {
  const sp = await searchParams;
  return <QuizListPage modul="genel_kultur" searchParams={sp} />;
}

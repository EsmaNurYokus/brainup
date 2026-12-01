import QuizPlayPage from "@/app/components/QuizPlayPage";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <QuizPlayPage modul="genel_kultur" id={id} />;
}

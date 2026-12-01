import KartPage from "@/app/components/KartPage";

export default async function Page({
  params,
}: {
  params: Promise<{ kategori: string }>;
}) {
  const { kategori } = await params;
  return <KartPage modul="genel_kultur" slug={kategori} />;
}

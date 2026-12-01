import YarismaGame from "@/app/components/YarismaGame";
import { prisma } from "@/app/lib/db";

export const metadata = { title: "Yarışma — Oyun" };

// Tüm soruları tarayıcıya gönderebilmek için sunucuda tüm paketler hazır.
export default async function Page() {
  const packs = await prisma.quizPack.findMany({
    where: { questions: { some: {} } },
    select: {
      id: true,
      baslik: true,
      questions: {
        select: {
          id: true,
          soruMetni: true,
          sikA: true,
          sikB: true,
          sikC: true,
          sikD: true,
          dogruSik: true,
        },
      },
    },
  });
  return <YarismaGame packs={packs} />;
}

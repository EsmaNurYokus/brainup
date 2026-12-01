"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/db";
import { requireUser } from "@/app/lib/dal";
import {
  QuizPackSchema,
  QuizQuestionSchema,
} from "@/app/lib/validators";

export type QuizState =
  | { ok?: boolean; errors?: Record<string, string[]>; message?: string }
  | undefined;

export async function createQuizPackAction(
  _prev: QuizState,
  formData: FormData,
): Promise<QuizState> {
  const me = await requireUser();
  const parsed = QuizPackSchema.safeParse({
    baslik: formData.get("baslik"),
    modul: formData.get("modul"),
    categoryId: formData.get("categoryId"),
    zorluk: formData.get("zorluk"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const pack = await prisma.quizPack.create({
    data: {
      ...parsed.data,
      tip: "topluluk",
      olusturanId: me.id,
    },
  });
  revalidatePath("/hazirla");
  redirect(`/hazirla/${pack.id}/duzenle`);
}

export async function updateQuizPackAction(
  packId: number,
  _prev: QuizState,
  formData: FormData,
): Promise<QuizState> {
  const me = await requireUser();
  const pack = await prisma.quizPack.findUnique({ where: { id: packId } });
  if (!pack || (pack.olusturanId !== me.id && me.rol !== "admin")) {
    return { message: "Yetki yok" };
  }
  const parsed = QuizPackSchema.safeParse({
    baslik: formData.get("baslik"),
    modul: formData.get("modul"),
    categoryId: formData.get("categoryId"),
    zorluk: formData.get("zorluk"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.quizPack.update({ where: { id: packId }, data: parsed.data });
  revalidatePath(`/hazirla/${packId}/duzenle`);
  revalidatePath("/hazirla");
  return { ok: true, message: "Paket güncellendi" };
}

export async function deleteQuizPackAction(packId: number) {
  const me = await requireUser();
  const pack = await prisma.quizPack.findUnique({ where: { id: packId } });
  if (!pack) redirect("/hazirla");
  if (pack.olusturanId !== me.id && me.rol !== "admin") redirect("/hazirla");
  await prisma.quizPack.delete({ where: { id: packId } });
  revalidatePath("/hazirla");
  redirect("/hazirla");
}

export async function addQuestionAction(
  packId: number,
  _prev: QuizState,
  formData: FormData,
): Promise<QuizState> {
  const me = await requireUser();
  const pack = await prisma.quizPack.findUnique({ where: { id: packId } });
  if (!pack || (pack.olusturanId !== me.id && me.rol !== "admin")) {
    return { message: "Yetki yok" };
  }
  const parsed = QuizQuestionSchema.safeParse({
    soruMetni: formData.get("soruMetni"),
    sikA: formData.get("sikA"),
    sikB: formData.get("sikB"),
    sikC: formData.get("sikC"),
    sikD: formData.get("sikD"),
    dogruSik: formData.get("dogruSik"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.quizQuestion.create({
    data: { ...parsed.data, quizPackId: packId },
  });
  revalidatePath(`/hazirla/${packId}/duzenle`);
  return { ok: true, message: "Soru eklendi" };
}

export async function deleteQuestionAction(packId: number, questionId: number) {
  const me = await requireUser();
  const pack = await prisma.quizPack.findUnique({ where: { id: packId } });
  if (!pack) redirect("/hazirla");
  if (pack.olusturanId !== me.id && me.rol !== "admin") redirect("/hazirla");
  // Sorunun gerçekten bu pakete ait olduğundan emin ol (başka paketin sorusu silinemesin)
  await prisma.quizQuestion.deleteMany({ where: { id: questionId, quizPackId: packId } });
  revalidatePath(`/hazirla/${packId}/duzenle`);
}

"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/db";
import { requireAdmin } from "@/app/lib/dal";
import {
  CategorySchema,
  FlashcardSchema,
  WordSchema,
} from "@/app/lib/validators";

export type AdminState =
  | { ok?: boolean; errors?: Record<string, string[]>; message?: string }
  | undefined;

// Categories
export async function createCategoryAction(
  _prev: AdminState,
  fd: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const parsed = CategorySchema.safeParse({
    ad: fd.get("ad"),
    modul: fd.get("modul"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  try {
    await prisma.category.create({ data: parsed.data });
  } catch {
    return { message: "Bu kategori bu modülde zaten var." };
  }
  revalidatePath("/admin/kategoriler");
  return { ok: true, message: "Kategori eklendi" };
}

export async function deleteCategoryAction(id: number) {
  await requireAdmin();
  try {
    await prisma.category.delete({ where: { id } });
  } catch {
    // sessizce yut: bağlı kayıtlar varsa silinmez
  }
  revalidatePath("/admin/kategoriler");
}

// Flashcards
export async function createFlashcardAction(
  _prev: AdminState,
  fd: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const parsed = FlashcardSchema.safeParse({
    categoryId: fd.get("categoryId"),
    onYuz: fd.get("onYuz"),
    arkaYuz: fd.get("arkaYuz"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.flashcard.create({ data: parsed.data });
  revalidatePath("/admin/kartlar");
  return { ok: true, message: "Kart eklendi" };
}

export async function deleteFlashcardAction(id: number) {
  await requireAdmin();
  await prisma.flashcard.delete({ where: { id } });
  revalidatePath("/admin/kartlar");
}

// Words
export async function createWordAction(
  _prev: AdminState,
  fd: FormData,
): Promise<AdminState> {
  await requireAdmin();
  const parsed = WordSchema.safeParse({
    ingilizce: fd.get("ingilizce"),
    turkce: fd.get("turkce"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.word.create({ data: parsed.data });
  revalidatePath("/admin/kelimeler");
  return { ok: true, message: "Kelime eklendi" };
}

export async function deleteWordAction(id: number) {
  await requireAdmin();
  await prisma.word.delete({ where: { id } });
  revalidatePath("/admin/kelimeler");
}

// Quiz packs
export async function deleteQuizPackAction(id: number) {
  await requireAdmin();
  await prisma.quizPack.delete({ where: { id } });
  revalidatePath("/admin/quizler");
}

export async function toggleQuizTipAction(id: number) {
  await requireAdmin();
  const p = await prisma.quizPack.findUnique({ where: { id } });
  if (!p) return;
  await prisma.quizPack.update({
    where: { id },
    data: { tip: p.tip === "hazir" ? "topluluk" : "hazir" },
  });
  revalidatePath("/admin/quizler");
}

// Users
export async function deleteUserAction(id: number) {
  const me = await requireAdmin();
  if (me.id === id) redirect("/admin/kullanicilar");
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/kullanicilar");
}

export async function toggleUserRoleAction(id: number) {
  const me = await requireAdmin();
  if (me.id === id) return;
  const u = await prisma.user.findUnique({ where: { id } });
  if (!u) return;
  await prisma.user.update({
    where: { id },
    data: { rol: u.rol === "admin" ? "user" : "admin" },
  });
  revalidatePath("/admin/kullanicilar");
}

// Contact messages
export async function deleteMessageAction(id: number) {
  await requireAdmin();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/mesajlar");
}

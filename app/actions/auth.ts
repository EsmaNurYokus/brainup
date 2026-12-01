"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/db";
import { createSession, deleteSession } from "@/app/lib/session";
import { getCurrentUser } from "@/app/lib/dal";
import {
  LoginSchema,
  ProfileSchema,
  SignupSchema,
} from "@/app/lib/validators";

export type AuthState =
  | { ok?: false; errors?: Record<string, string[]>; message?: string }
  | undefined;

export async function signupAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = SignupSchema.safeParse({
    adSoyad: formData.get("adSoyad"),
    email: formData.get("email"),
    sifre: formData.get("sifre"),
    sifreTekrar: formData.get("sifreTekrar"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const { adSoyad, email, sifre } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { errors: { email: ["Bu e-posta zaten kayıtlı"] } };
  }
  const sifreHash = await bcrypt.hash(sifre, 10);
  const user = await prisma.user.create({
    data: { adSoyad, email, sifreHash, rol: "user" },
  });
  await createSession(user.id, "user");
  redirect("/");
}

export async function loginAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    sifre: formData.get("sifre"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const { email, sifre } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { message: "E-posta veya şifre hatalı" };
  }
  const ok = await bcrypt.compare(sifre, user.sifreHash);
  if (!ok) {
    return { message: "E-posta veya şifre hatalı" };
  }
  await createSession(user.id, user.rol);
  redirect(user.rol === "admin" ? "/admin" : "/");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/");
}

export async function updateProfileAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const me = await getCurrentUser();
  if (!me) redirect("/giris");
  const parsed = ProfileSchema.safeParse({
    adSoyad: formData.get("adSoyad"),
    email: formData.get("email"),
    yeniSifre: formData.get("yeniSifre") ?? "",
    yeniSifreTekrar: formData.get("yeniSifreTekrar") ?? "",
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const { adSoyad, email, yeniSifre } = parsed.data;
  if (email !== me.email) {
    const taken = await prisma.user.findUnique({ where: { email } });
    if (taken) return { errors: { email: ["Bu e-posta başka bir hesapta kullanılıyor"] } };
  }
  const data: { adSoyad: string; email: string; sifreHash?: string } = { adSoyad, email };
  if (yeniSifre && yeniSifre.length > 0) {
    data.sifreHash = await bcrypt.hash(yeniSifre, 10);
  }
  await prisma.user.update({ where: { id: me.id }, data });
  revalidatePath("/profil");
  return { ok: true as never, message: "Profil güncellendi" } as unknown as AuthState;
}

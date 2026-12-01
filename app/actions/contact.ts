"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/db";
import { ContactSchema } from "@/app/lib/validators";

export type ContactState =
  | { ok?: boolean; errors?: Record<string, string[]>; message?: string }
  | undefined;

export async function sendContactAction(
  _prev: ContactState,
  fd: FormData,
): Promise<ContactState> {
  const parsed = ContactSchema.safeParse({
    adSoyad: fd.get("adSoyad"),
    email: fd.get("email"),
    konu: fd.get("konu"),
    mesaj: fd.get("mesaj"),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.contactMessage.create({ data: parsed.data });
  revalidatePath("/admin/mesajlar");
  return { ok: true, message: "Mesajın iletildi, teşekkürler!" };
}

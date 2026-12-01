import { z } from "zod";

export const SignupSchema = z
  .object({
    adSoyad: z.string().min(2, "Ad soyad en az 2 karakter olmalı").max(80).trim(),
    email: z.string().email("Geçerli bir e-posta giriniz").toLowerCase().trim(),
    sifre: z.string().min(6, "Şifre en az 6 karakter olmalı"),
    sifreTekrar: z.string().min(6),
  })
  .refine((d) => d.sifre === d.sifreTekrar, {
    message: "Şifreler eşleşmiyor",
    path: ["sifreTekrar"],
  });

export const LoginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta giriniz").toLowerCase().trim(),
  sifre: z.string().min(1, "Şifre gerekli"),
});

export const ProfileSchema = z
  .object({
    adSoyad: z.string().min(2).max(80).trim(),
    email: z.string().email().toLowerCase().trim(),
    yeniSifre: z.string().optional().or(z.literal("")),
    yeniSifreTekrar: z.string().optional().or(z.literal("")),
  })
  .refine(
    (d) =>
      !d.yeniSifre || d.yeniSifre.length === 0 || d.yeniSifre === d.yeniSifreTekrar,
    { message: "Şifreler eşleşmiyor", path: ["yeniSifreTekrar"] },
  )
  .refine((d) => !d.yeniSifre || d.yeniSifre.length === 0 || d.yeniSifre.length >= 6, {
    message: "Şifre en az 6 karakter olmalı",
    path: ["yeniSifre"],
  });

export const ContactSchema = z.object({
  adSoyad: z.string().min(2).max(80).trim(),
  email: z.string().email().toLowerCase().trim(),
  konu: z.string().min(2).max(120).trim(),
  mesaj: z.string().min(5).max(2000).trim(),
});

export const QuizPackSchema = z.object({
  baslik: z.string().min(3).max(120).trim(),
  modul: z.enum(["bilgi", "genel_kultur", "dil"]),
  categoryId: z.coerce.number().int().positive(),
  zorluk: z.enum(["kolay", "orta", "zor"]),
});

export const QuizQuestionSchema = z.object({
  soruMetni: z.string().min(3).max(500).trim(),
  sikA: z.string().min(1).max(200).trim(),
  sikB: z.string().min(1).max(200).trim(),
  sikC: z.string().min(1).max(200).trim(),
  sikD: z.string().min(1).max(200).trim(),
  dogruSik: z.enum(["A", "B", "C", "D"]),
});

export const FlashcardSchema = z.object({
  categoryId: z.coerce.number().int().positive(),
  onYuz: z.string().min(1).max(500).trim(),
  arkaYuz: z.string().min(1).max(1000).trim(),
});

export const WordSchema = z.object({
  ingilizce: z.string().min(1).max(80).trim(),
  turkce: z.string().min(1).max(200).trim(),
});

export const CategorySchema = z.object({
  ad: z.string().min(2).max(80).trim(),
  modul: z.enum(["bilgi", "genel_kultur", "dil"]),
});

export type ModulKey = "bilgi" | "genel_kultur" | "dil";

export const MODUL_BASE: Record<ModulKey, string> = {
  bilgi: "/bilgi",
  genel_kultur: "/genel-kultur",
  dil: "/dil",
};

export const MODUL_AD: Record<ModulKey, string> = {
  bilgi: "Bilgi",
  genel_kultur: "Genel Kültür",
  dil: "Dil",
};

export const MODUL_RENK: Record<ModulKey, string> = {
  bilgi: "from-indigo-500 to-violet-600",
  genel_kultur: "from-emerald-500 to-teal-600",
  dil: "from-amber-500 to-orange-600",
};

export const ZORLUK_AD: Record<"kolay" | "orta" | "zor", string> = {
  kolay: "Kolay",
  orta: "Orta",
  zor: "Zor",
};

export function slugifyKategori(ad: string): string {
  return ad
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ö/g, "o")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

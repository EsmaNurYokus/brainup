import Link from "next/link";
import { requireAdmin } from "@/app/lib/dal";

const items = [
  { href: "/admin", label: "Panel" },
  { href: "/admin/kullanicilar", label: "Kullanıcılar" },
  { href: "/admin/kategoriler", label: "Kategoriler" },
  { href: "/admin/kartlar", label: "Bilgi Kartları" },
  { href: "/admin/kelimeler", label: "Kelimeler" },
  { href: "/admin/quizler", label: "Quizler" },
  { href: "/admin/mesajlar", label: "Mesajlar" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = await requireAdmin();
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[220px_1fr]">
      <aside className="md:sticky md:top-20 md:self-start">
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-4 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-rose-600">
            Yönetici
          </p>
          <p className="mt-0.5 font-semibold text-slate-800">{me.adSoyad}</p>
        </div>
        <nav className="mt-3">
          <ul className="space-y-1">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-indigo-700"
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}

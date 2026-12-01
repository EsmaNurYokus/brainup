import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";

type Props = {
  user: { id: number; adSoyad: string; rol: "user" | "admin" } | null;
};

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/bilgi", label: "Bilgi" },
  { href: "/genel-kultur", label: "Genel Kültür" },
  { href: "/dil", label: "Dil" },
  { href: "/yarisma", label: "Yarışma" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Navbar({ user }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-indigo-600">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">
            B
          </span>
          <span className="text-lg tracking-tight">BrainUp</span>
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-1 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-md px-3 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-indigo-600"
              >
                {l.label}
              </Link>
            </li>
          ))}
          {user && (
            <li>
              <Link
                href="/hazirla"
                className="rounded-md px-3 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-indigo-600"
              >
                Hazırla
              </Link>
            </li>
          )}
          {user?.rol === "admin" && (
            <li>
              <Link
                href="/admin"
                className="rounded-md px-3 py-1.5 font-medium text-rose-600 hover:bg-rose-50"
              >
                Yönetici
              </Link>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-2 text-sm">
          {!user ? (
            <>
              <Link
                href="/giris"
                className="rounded-md px-3 py-1.5 text-slate-700 hover:bg-slate-100"
              >
                Giriş Yap
              </Link>
              <Link
                href="/kayit"
                className="rounded-md bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
              >
                Kayıt Ol
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/profil"
                className="hidden rounded-md px-3 py-1.5 text-slate-700 hover:bg-slate-100 sm:inline"
              >
                {user.adSoyad.split(" ")[0]}
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50"
                >
                  Çıkış
                </button>
              </form>
            </>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      <div className="border-t border-slate-200 md:hidden">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block whitespace-nowrap rounded-md px-3 py-1 text-slate-600 hover:bg-slate-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
          {user && (
            <li>
              <Link href="/hazirla" className="block whitespace-nowrap rounded-md px-3 py-1 text-slate-600 hover:bg-slate-100">
                Hazırla
              </Link>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}

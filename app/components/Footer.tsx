import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} BrainUp — Aktif öğrenme platformu.</p>
        <div className="flex gap-4">
          <Link href="/hakkimizda" className="hover:text-indigo-600">
            Hakkımızda
          </Link>
          <Link href="/iletisim" className="hover:text-indigo-600">
            İletişim
          </Link>
        </div>
      </div>
    </footer>
  );
}

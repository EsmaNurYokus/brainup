import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <p className="text-7xl">🧐</p>
      <h1 className="mt-4 text-3xl font-bold text-slate-800">Sayfa Bulunamadı</h1>
      <p className="mt-2 text-slate-600">
        Aradığın sayfa taşınmış ya da hiç olmamış olabilir.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700"
      >
        Ana Sayfaya Dön
      </Link>
    </div>
  );
}

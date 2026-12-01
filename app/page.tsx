import Link from "next/link";
import { getCurrentUser } from "@/app/lib/dal";

const modules = [
  {
    href: "/bilgi",
    title: "Bilgi",
    desc: "Mühendislik ve teknik konularda kartlar + testler",
    emoji: "🧠",
    color: "from-indigo-500 to-violet-600",
  },
  {
    href: "/genel-kultur",
    title: "Genel Kültür",
    desc: "Tarih, coğrafya, bilim — kartlar + testler",
    emoji: "🌍",
    color: "from-emerald-500 to-teal-600",
  },
  {
    href: "/dil",
    title: "Dil (İngilizce)",
    desc: "Kelimelik + İngilizce-Türkçe testler",
    emoji: "🗣️",
    color: "from-amber-500 to-orange-600",
  },
  {
    href: "/yarisma",
    title: "Yarışma",
    desc: "Arkadaşlarla cihaz başında yarış (tamamen tarayıcıda)",
    emoji: "🏆",
    color: "from-rose-500 to-pink-600",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
              BrainUp
            </p>
            <h1 className="mt-2 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              Aktif Öğren,
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-amber-500 bg-clip-text text-transparent">
                Kalıcı Hatırla
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              Bilgi kartları ve testlerle Bilgi, Genel Kültür ve İngilizce
              konularını aktif hatırlama yöntemiyle çalış. Üye olmadan da
              kullanabilirsin — üye olursan kendi quiz paketlerini topluluğa
              ekleyebilirsin.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/bilgi"
                className="rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-indigo-700"
              >
                Hemen Başla
              </Link>
              {!user && (
                <Link
                  href="/kayit"
                  className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Kayıt Ol
                </Link>
              )}
              {user && (
                <Link
                  href="/hazirla"
                  className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Quiz Hazırla
                </Link>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-6 text-white shadow-md">
              <p className="text-4xl">🧠</p>
              <p className="mt-3 font-semibold">Aktif Hatırlama</p>
              <p className="text-sm opacity-90">
                Karta bakıp düşün, sonra çevir ve cevabı gör.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-md">
              <p className="text-4xl">📚</p>
              <p className="mt-3 font-semibold">Topluluk Quizleri</p>
              <p className="text-sm opacity-90">
                Üye olup kendi paketlerini paylaş.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-md">
              <p className="text-4xl">⚡</p>
              <p className="mt-3 font-semibold">Anında Geri Bildirim</p>
              <p className="text-sm opacity-90">
                Doğru/yanlış sayıları ve detaylar.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 p-6 text-white shadow-md">
              <p className="text-4xl">🏆</p>
              <p className="mt-3 font-semibold">Yarışma Modu</p>
              <p className="text-sm opacity-90">
                Arkadaşlarla cihaz başında eğlen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-bold text-slate-800">Modüller</h2>
        <p className="mt-1 text-slate-600">
          Dilediğin modüle git, kart çalış veya test çöz.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${m.color} text-2xl text-white`}
              >
                {m.emoji}
              </div>
              <h3 className="text-lg font-semibold text-slate-800">{m.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{m.desc}</p>
              <span className="mt-4 inline-block text-sm font-medium text-indigo-600 group-hover:underline">
                Modüle git →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-slate-800">Nasıl Çalışır?</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 text-indigo-700">
                1
              </span>
              <h3 className="mt-3 font-semibold text-slate-800">Modül seç</h3>
              <p className="mt-1 text-sm text-slate-600">
                Bilgi, Genel Kültür veya Dil modülünden birini aç.
              </p>
            </div>
            <div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-100 text-amber-700">
                2
              </span>
              <h3 className="mt-3 font-semibold text-slate-800">Çalış</h3>
              <p className="mt-1 text-sm text-slate-600">
                Bilgi kartlarıyla pekiştir, 10 soruluk testlerle ölç.
              </p>
            </div>
            <div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                3
              </span>
              <h3 className="mt-3 font-semibold text-slate-800">Paylaş</h3>
              <p className="mt-1 text-sm text-slate-600">
                Üye ol ve kendi quiz paketlerini toplulukla paylaş.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export const metadata = { title: "Hakkımızda — BrainUp" };

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <header>
        <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">
          Hakkımızda
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">BrainUp Nedir?</h1>
      </header>

      <div className="prose mt-6 max-w-none text-slate-700">
        <p>
          <strong>BrainUp</strong>, öğrenmeyi pasif okumadan çıkarıp aktif
          hatırlamaya (active recall) dayandıran bir eğitim platformudur.
          Üniversite/lise öğrencileri, genel kültürünü geliştirmek isteyenler
          ve İngilizce kelime dağarcığını genişletmek isteyenler için
          tasarlandı.
        </p>

        <h2 className="mt-6 text-xl font-semibold text-slate-800">Neler Sunuyoruz?</h2>
        <ul className="mt-2 list-inside list-disc space-y-1">
          <li>
            <strong>Bilgi modülü:</strong> Mühendislik/teknik konularda
            flip-card&apos;lar ve 10 soruluk testler.
          </li>
          <li>
            <strong>Genel Kültür modülü:</strong> Tarih, coğrafya ve bilim
            sorularıyla genel kültür pratiği.
          </li>
          <li>
            <strong>Dil modülü:</strong> İngilizce-Türkçe kelimelik ve
            kelime testleri.
          </li>
          <li>
            <strong>Hazırla:</strong> Üye olarak kendi quizlerini hazırlayıp
            toplulukla paylaş.
          </li>
          <li>
            <strong>Yarışma:</strong> Tek bir cihaz başında arkadaşlarla sırayla
            soru çöz — tamamen tarayıcıda.
          </li>
        </ul>

        <h2 className="mt-6 text-xl font-semibold text-slate-800">Neden Aktif Hatırlama?</h2>
        <p>
          Pasif okuma kısa vadeli hafızada kalır. Bilgiyi kart ön yüzüne
          bakıp hatırlamaya çalışmak ve sonra cevabı görmek, beynin uzun
          süreli hafızada güçlü bağlantılar kurmasını sağlar. BrainUp&apos;ın
          tüm akışı bu prensip üzerine kurulu.
        </p>
      </div>
    </article>
  );
}

import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString:
    process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL ?? "",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Admin
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error("ADMIN_EMAIL ve ADMIN_PASSWORD .env içinde tanımlanmalı");
  }
  if (adminPassword.length < 12) {
    throw new Error("ADMIN_PASSWORD en az 12 karakter olmalı");
  }
  const adminHash = await bcrypt.hash(adminPassword, 10);
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { rol: "admin", sifreHash: adminHash, adSoyad: "BrainUp Yönetici" },
    create: {
      email: adminEmail,
      adSoyad: "BrainUp Yönetici",
      sifreHash: adminHash,
      rol: "admin",
    },
  });

  // Demo user (sadece DEMO_PASSWORD tanımlıysa oluşturulur)
  const demoPassword = process.env.DEMO_PASSWORD;
  if (demoPassword) {
    const demoHash = await bcrypt.hash(demoPassword, 10);
    await prisma.user.upsert({
      where: { email: "demo@brainup.local" },
      update: { sifreHash: demoHash },
      create: {
        email: "demo@brainup.local",
        adSoyad: "Demo Kullanıcı",
        sifreHash: demoHash,
        rol: "user",
      },
    });
  }

  // Categories
  const catData = [
    // bilgi
    { ad: "Veri Yapıları", modul: "bilgi" as const },
    { ad: "Algoritmalar", modul: "bilgi" as const },
    { ad: "Veritabanları", modul: "bilgi" as const },
    // genel_kultur
    { ad: "Tarih", modul: "genel_kultur" as const },
    { ad: "Coğrafya", modul: "genel_kultur" as const },
    { ad: "Bilim", modul: "genel_kultur" as const },
    // dil
    { ad: "Günlük Hayat", modul: "dil" as const },
  ];

  const cats: Record<string, number> = {};
  for (const c of catData) {
    const found = await prisma.category.upsert({
      where: { ad_modul: { ad: c.ad, modul: c.modul } },
      update: {},
      create: c,
    });
    cats[`${c.modul}:${c.ad}`] = found.id;
  }

  // Flashcards
  const flashSeed: Array<{ cat: string; onYuz: string; arkaYuz: string }> = [
    { cat: "bilgi:Veri Yapıları", onYuz: "Yığın (Stack) nedir?", arkaYuz: "LIFO (Last-In-First-Out) prensibiyle çalışan veri yapısıdır." },
    { cat: "bilgi:Veri Yapıları", onYuz: "Kuyruk (Queue) nedir?", arkaYuz: "FIFO (First-In-First-Out) prensibiyle çalışan veri yapısıdır." },
    { cat: "bilgi:Veri Yapıları", onYuz: "Bağlı liste (Linked List)", arkaYuz: "Her elemanın sonraki elemana referans tuttuğu doğrusal veri yapısıdır." },
    { cat: "bilgi:Veri Yapıları", onYuz: "İkili Arama Ağacı (BST)", arkaYuz: "Sol alt ağaç < kök < sağ alt ağaç özelliğini taşıyan ağaç yapısıdır." },
    { cat: "bilgi:Veri Yapıları", onYuz: "Hash Tablosu", arkaYuz: "Anahtardan değere O(1) ortalama sürede erişim sağlayan veri yapısıdır." },
    { cat: "bilgi:Algoritmalar", onYuz: "Big-O nedir?", arkaYuz: "Algoritmanın en kötü durumdaki zaman/uzay karmaşıklığını ifade eden notasyondur." },
    { cat: "bilgi:Algoritmalar", onYuz: "Quick Sort karmaşıklığı?", arkaYuz: "Ortalama O(n log n), en kötü O(n²)." },
    { cat: "bilgi:Algoritmalar", onYuz: "Binary Search çalışması", arkaYuz: "Sıralı dizide hedefi yarıya bölerek O(log n) sürede bulur." },
    { cat: "bilgi:Algoritmalar", onYuz: "Dinamik programlama", arkaYuz: "Alt problemleri çözüp sonuçlarını saklayarak tekrar hesaplamayı önleyen tekniktir." },
    { cat: "bilgi:Veritabanları", onYuz: "ACID nedir?", arkaYuz: "Atomicity, Consistency, Isolation, Durability — transaction garantileri." },
    { cat: "bilgi:Veritabanları", onYuz: "Normalizasyon", arkaYuz: "Veritabanında veri tekrarını azaltan ve bütünlüğü artıran tasarım sürecidir." },
    { cat: "bilgi:Veritabanları", onYuz: "Index nedir?", arkaYuz: "Sorgu hızını artırmak için tabloya eklenen veri yapısıdır." },

    { cat: "genel_kultur:Tarih", onYuz: "İstanbul ne zaman fethedildi?", arkaYuz: "29 Mayıs 1453, Fatih Sultan Mehmet tarafından." },
    { cat: "genel_kultur:Tarih", onYuz: "Cumhuriyet ilanı", arkaYuz: "29 Ekim 1923'te ilan edildi." },
    { cat: "genel_kultur:Tarih", onYuz: "Magna Carta", arkaYuz: "1215'te İngiltere'de kralın yetkilerini sınırlayan belge." },
    { cat: "genel_kultur:Tarih", onYuz: "Fransız İhtilali", arkaYuz: "1789'da başlayan ve modern siyasal düşünceyi şekillendiren devrim." },
    { cat: "genel_kultur:Tarih", onYuz: "Sanayi Devrimi", arkaYuz: "18. yüzyıl sonu İngiltere'de başlayan üretim devrimi." },

    { cat: "genel_kultur:Coğrafya", onYuz: "Dünyanın en uzun nehri?", arkaYuz: "Nil Nehri (6.650 km)." },
    { cat: "genel_kultur:Coğrafya", onYuz: "Türkiye'nin başkenti?", arkaYuz: "Ankara." },
    { cat: "genel_kultur:Coğrafya", onYuz: "En büyük okyanus?", arkaYuz: "Büyük Okyanus (Pasifik)." },
    { cat: "genel_kultur:Coğrafya", onYuz: "Everest yüksekliği", arkaYuz: "8.849 metre — dünyanın en yüksek dağı." },

    { cat: "genel_kultur:Bilim", onYuz: "Suyun kimyasal formülü?", arkaYuz: "H₂O" },
    { cat: "genel_kultur:Bilim", onYuz: "Işık hızı", arkaYuz: "Boşlukta yaklaşık 299.792 km/s." },
    { cat: "genel_kultur:Bilim", onYuz: "DNA açılımı", arkaYuz: "Deoksiribonükleik asit." },
    { cat: "genel_kultur:Bilim", onYuz: "Yerçekimi sabiti", arkaYuz: "Yaklaşık 9,81 m/s²." },
  ];

  await prisma.flashcard.deleteMany();
  for (const f of flashSeed) {
    await prisma.flashcard.create({
      data: { categoryId: cats[f.cat], onYuz: f.onYuz, arkaYuz: f.arkaYuz },
    });
  }

  // Words (English-Turkish)
  const wordSeed: Array<[string, string]> = [
    ["abandon", "terk etmek"],
    ["achieve", "başarmak"],
    ["beautiful", "güzel"],
    ["brave", "cesur"],
    ["build", "inşa etmek"],
    ["challenge", "meydan okuma"],
    ["curious", "meraklı"],
    ["develop", "geliştirmek"],
    ["enormous", "kocaman"],
    ["explore", "keşfetmek"],
    ["famous", "ünlü"],
    ["generous", "cömert"],
    ["honest", "dürüst"],
    ["improve", "geliştirmek"],
    ["journey", "yolculuk"],
    ["knowledge", "bilgi"],
    ["language", "dil"],
    ["mention", "bahsetmek"],
    ["nature", "doğa"],
    ["opportunity", "fırsat"],
    ["patient", "sabırlı"],
    ["quiet", "sessiz"],
    ["respect", "saygı"],
    ["successful", "başarılı"],
    ["travel", "seyahat etmek"],
    ["unique", "eşsiz"],
    ["valuable", "değerli"],
    ["wisdom", "bilgelik"],
    ["yesterday", "dün"],
    ["zone", "bölge"],
  ];
  await prisma.word.deleteMany();
  for (const [ingilizce, turkce] of wordSeed) {
    await prisma.word.create({ data: { ingilizce, turkce } });
  }

  // Hazır quizler
  await prisma.quizPack.deleteMany({ where: { tip: "hazir" } });

  async function olusturQuiz(
    baslik: string,
    modul: "bilgi" | "genel_kultur" | "dil",
    kategori: string,
    zorluk: "kolay" | "orta" | "zor",
    sorular: Array<{ q: string; a: string; b: string; c: string; d: string; d_sik: "A" | "B" | "C" | "D" }>,
  ) {
    const pack = await prisma.quizPack.create({
      data: {
        baslik,
        modul,
        categoryId: cats[`${modul}:${kategori}`],
        zorluk,
        tip: "hazir",
        olusturanId: admin.id,
      },
    });
    for (const s of sorular) {
      await prisma.quizQuestion.create({
        data: {
          quizPackId: pack.id,
          soruMetni: s.q,
          sikA: s.a, sikB: s.b, sikC: s.c, sikD: s.d,
          dogruSik: s.d_sik,
        },
      });
    }
  }

  await olusturQuiz("Veri Yapıları Temelleri", "bilgi", "Veri Yapıları", "kolay", [
    { q: "LIFO çalışan veri yapısı?", a: "Kuyruk", b: "Yığın", c: "Bağlı Liste", d: "Hash Tablosu", d_sik: "B" },
    { q: "FIFO çalışan veri yapısı?", a: "Yığın", b: "Hash Tablosu", c: "Kuyruk", d: "Heap", d_sik: "C" },
    { q: "İkili arama ağacında sol alt ağaç köke göre?", a: "Büyüktür", b: "Eşittir", c: "Küçüktür", d: "Boştur", d_sik: "C" },
    { q: "Hash tablosunda ortalama erişim?", a: "O(n)", b: "O(log n)", c: "O(n²)", d: "O(1)", d_sik: "D" },
    { q: "Bağlı listede her düğüm neyi tutar?", a: "Veri ve sonraki düğüm referansı", b: "Sadece veri", c: "İndeks", d: "Hash değeri", d_sik: "A" },
    { q: "Push/Pop hangi yapıda kullanılır?", a: "Kuyruk", b: "Yığın", c: "Graf", d: "Trie", d_sik: "B" },
    { q: "Enqueue/Dequeue hangi yapıda kullanılır?", a: "Yığın", b: "Heap", c: "Kuyruk", d: "Set", d_sik: "C" },
    { q: "Tam ikili ağaçta n düğüm için yükseklik?", a: "O(log n)", b: "O(n)", c: "O(n log n)", d: "O(1)", d_sik: "A" },
    { q: "Hangisi doğrusal veri yapısıdır?", a: "Ağaç", b: "Graf", c: "Dizi", d: "Trie", d_sik: "C" },
    { q: "Heap'te kök eleman?", a: "Rastgele", b: "Min veya Max", c: "Ortanca", d: "Son eklenen", d_sik: "B" },
  ]);

  await olusturQuiz("Algoritma Karmaşıklığı", "bilgi", "Algoritmalar", "orta", [
    { q: "Binary search karmaşıklığı?", a: "O(n)", b: "O(log n)", c: "O(n²)", d: "O(1)", d_sik: "B" },
    { q: "Quick Sort ortalama karmaşıklığı?", a: "O(n²)", b: "O(n log n)", c: "O(log n)", d: "O(n)", d_sik: "B" },
    { q: "Bubble Sort en kötü?", a: "O(n)", b: "O(n log n)", c: "O(n²)", d: "O(log n)", d_sik: "C" },
    { q: "Merge Sort kararlı mıdır?", a: "Evet", b: "Hayır", c: "Duruma göre", d: "Bilinmiyor", d_sik: "A" },
    { q: "DFS hangi veri yapısı kullanır?", a: "Kuyruk", b: "Yığın", c: "Heap", d: "Hash", d_sik: "B" },
    { q: "BFS hangi veri yapısı kullanır?", a: "Kuyruk", b: "Yığın", c: "Heap", d: "Set", d_sik: "A" },
    { q: "Dijkstra hangi problemi çözer?", a: "En kısa yol", b: "Sıralama", c: "Hash çarpışması", d: "Kapsayan ağaç sayma", d_sik: "A" },
    { q: "Memoization hangi paradigmaya aittir?", a: "Greedy", b: "Dinamik programlama", c: "Brute force", d: "Backtracking", d_sik: "B" },
    { q: "Hangisi O(1) uzay?", a: "Merge Sort", b: "Quick Sort", c: "Sayaç tutmak", d: "DFS", d_sik: "C" },
    { q: "Big-Theta neyi ifade eder?", a: "Üst sınır", b: "Alt sınır", c: "Sıkı sınır", d: "Beklenen", d_sik: "C" },
  ]);

  await olusturQuiz("Veritabanı Temelleri", "bilgi", "Veritabanları", "kolay", [
    { q: "ACID'in 'A'sı nedir?", a: "Atomicity", b: "Access", c: "Accuracy", d: "Active", d_sik: "A" },
    { q: "Yabancı anahtar (Foreign Key) ne işe yarar?", a: "İndex oluşturur", b: "İlişki tanımlar", c: "Sorguyu hızlandırır", d: "Veri sıkıştırır", d_sik: "B" },
    { q: "SQL'de tablo silmek için?", a: "REMOVE", b: "DELETE TABLE", c: "DROP TABLE", d: "ERASE", d_sik: "C" },
    { q: "1. Normal Form ne gerektirir?", a: "Atomik değerler", b: "Birincil anahtar yoklugu", c: "Çoklu değer", d: "Süreklilik", d_sik: "A" },
    { q: "Index ne sağlar?", a: "Yazma hızı", b: "Okuma/sorgu hızı", c: "Şifreleme", d: "Yedekleme", d_sik: "B" },
    { q: "JOIN türü olmayan?", a: "INNER", b: "OUTER", c: "CROSS", d: "OVERLAP", d_sik: "D" },
    { q: "Birincil anahtar (Primary Key) özelliği?", a: "Boş olabilir", b: "Tekrarlanabilir", c: "Tekildir ve null olamaz", d: "Stringdir", d_sik: "C" },
    { q: "SQL'de güncelleme komutu?", a: "MODIFY", b: "UPDATE", c: "ALTER", d: "SET", d_sik: "B" },
    { q: "Transaction'ın geri alınması?", a: "COMMIT", b: "ROLLBACK", c: "ABORT", d: "CANCEL", d_sik: "B" },
    { q: "İlişkisel DB'de tablo karşılığı?", a: "Doküman", b: "Koleksiyon", c: "Relation", d: "Tuple", d_sik: "C" },
  ]);

  await olusturQuiz("Tarih Soruları", "genel_kultur", "Tarih", "kolay", [
    { q: "İstanbul'un fethi hangi yılda?", a: "1453", b: "1492", c: "1521", d: "1402", d_sik: "A" },
    { q: "Cumhuriyet hangi yıl ilan edildi?", a: "1920", b: "1922", c: "1923", d: "1924", d_sik: "C" },
    { q: "Fransız İhtilali yılı?", a: "1789", b: "1815", c: "1848", d: "1871", d_sik: "A" },
    { q: "Magna Carta hangi yılda imzalandı?", a: "1066", b: "1215", c: "1453", d: "1517", d_sik: "B" },
    { q: "Çanakkale Zaferi tarihi?", a: "18 Mart 1915", b: "30 Ağustos 1922", c: "23 Nisan 1920", d: "29 Ekim 1923", d_sik: "A" },
    { q: "II. Dünya Savaşı bitti?", a: "1939", b: "1942", c: "1945", d: "1950", d_sik: "C" },
    { q: "Sanayi Devrimi ilk hangi ülkede?", a: "Fransa", b: "İngiltere", c: "Almanya", d: "ABD", d_sik: "B" },
    { q: "Mustafa Kemal Atatürk doğumu?", a: "1879", b: "1881", c: "1883", d: "1888", d_sik: "B" },
    { q: "Sevr Antlaşması yılı?", a: "1918", b: "1920", c: "1923", d: "1925", d_sik: "B" },
    { q: "Berlin Duvarı yıkıldı?", a: "1989", b: "1991", c: "1985", d: "1979", d_sik: "A" },
  ]);

  await olusturQuiz("Coğrafya Karışık", "genel_kultur", "Coğrafya", "orta", [
    { q: "En uzun nehir?", a: "Amazon", b: "Nil", c: "Yangtze", d: "Mississippi", d_sik: "B" },
    { q: "Türkiye'nin en yüksek dağı?", a: "Erciyes", b: "Uludağ", c: "Ağrı", d: "Süphan", d_sik: "C" },
    { q: "En büyük okyanus?", a: "Atlantik", b: "Hint", c: "Pasifik", d: "Arktik", d_sik: "C" },
    { q: "Sahra çölü hangi kıtada?", a: "Asya", b: "Afrika", c: "Avustralya", d: "Güney Amerika", d_sik: "B" },
    { q: "Türkiye'nin yüzölçümü yaklaşık?", a: "500 bin km²", b: "600 bin km²", c: "780 bin km²", d: "900 bin km²", d_sik: "C" },
    { q: "İstanbul Boğazı hangi denizleri birleştirir?", a: "Ege-Akdeniz", b: "Karadeniz-Marmara", c: "Marmara-Ege", d: "Karadeniz-Akdeniz", d_sik: "B" },
    { q: "Avrupa'nın en uzun nehri?", a: "Tuna", b: "Volga", c: "Ren", d: "Sen", d_sik: "B" },
    { q: "En kalabalık ülke?", a: "ABD", b: "Hindistan", c: "Çin", d: "Endonezya", d_sik: "B" },
    { q: "Türkiye kaç komşusu vardır?", a: "5", b: "6", c: "7", d: "8", d_sik: "D" },
    { q: "Dünya'nın eksen eğikliği?", a: "23,5°", b: "30°", c: "45°", d: "10°", d_sik: "A" },
  ]);

  await olusturQuiz("Bilim Bilgisi", "genel_kultur", "Bilim", "orta", [
    { q: "Su'nun kimyasal formülü?", a: "CO₂", b: "H₂O", c: "O₂", d: "NaCl", d_sik: "B" },
    { q: "Işık hızı yaklaşık?", a: "300 m/s", b: "3.000 km/s", c: "300.000 km/s", d: "30 km/s", d_sik: "C" },
    { q: "DNA açılımı?", a: "Diasit Nükleik Asit", b: "Deoksiribonükleik Asit", c: "Dinamik Nüklear Asit", d: "Dual Nükleik Asit", d_sik: "B" },
    { q: "Yerçekimi sabiti yaklaşık?", a: "9,81 m/s²", b: "6,67 m/s²", c: "1 m/s²", d: "10 km/s²", d_sik: "A" },
    { q: "Atomun çekirdeğinde olmayan?", a: "Proton", b: "Nötron", c: "Elektron", d: "Hepsi var", d_sik: "C" },
    { q: "Periyodik tabloda altın sembolü?", a: "Ag", b: "Au", c: "Al", d: "Ar", d_sik: "B" },
    { q: "Hücrenin enerji santrali?", a: "Ribozom", b: "Çekirdek", c: "Mitokondri", d: "Endoplazmik retikulum", d_sik: "C" },
    { q: "Güneş sistemindeki gezegen sayısı?", a: "7", b: "8", c: "9", d: "10", d_sik: "B" },
    { q: "Pi sayısı yaklaşık?", a: "2,71", b: "3,14", c: "1,41", d: "3,33", d_sik: "B" },
    { q: "Newton'un 2. yasası?", a: "F=ma", b: "E=mc²", c: "PV=nRT", d: "V=IR", d_sik: "A" },
  ]);

  await olusturQuiz("İngilizce Kelime Testi 1", "dil", "Günlük Hayat", "kolay", [
    { q: "'Beautiful' kelimesinin Türkçesi?", a: "çirkin", b: "güzel", c: "küçük", d: "büyük", d_sik: "B" },
    { q: "'Knowledge' ne demek?", a: "bilgi", b: "yolculuk", c: "fırsat", d: "deneyim", d_sik: "A" },
    { q: "'Journey' karşılığı?", a: "macera", b: "yolculuk", c: "dağ", d: "deniz", d_sik: "B" },
    { q: "'Honest' anlamı?", a: "kibirli", b: "cömert", c: "dürüst", d: "hızlı", d_sik: "C" },
    { q: "'Brave' karşılığı?", a: "korkak", b: "akıllı", c: "cesur", d: "sevimli", d_sik: "C" },
    { q: "'Wisdom' demek?", a: "bilgelik", b: "hız", c: "para", d: "kuvvet", d_sik: "A" },
    { q: "'Travel' anlamı?", a: "uyumak", b: "seyahat etmek", c: "çalışmak", d: "konuşmak", d_sik: "B" },
    { q: "'Famous' karşılığı?", a: "ünlü", b: "sessiz", c: "değerli", d: "merhametli", d_sik: "A" },
    { q: "'Quiet' anlamı?", a: "sessiz", b: "gürültülü", c: "korkak", d: "cömert", d_sik: "A" },
    { q: "'Develop' karşılığı?", a: "geliştirmek", b: "satmak", c: "kapatmak", d: "yıkmak", d_sik: "A" },
  ]);

  await olusturQuiz("İngilizce Kelime Testi 2", "dil", "Günlük Hayat", "orta", [
    { q: "'Achieve' karşılığı?", a: "başarmak", b: "kaybolmak", c: "satın almak", d: "kabul etmek", d_sik: "A" },
    { q: "'Generous' demek?", a: "cömert", b: "cimri", c: "ünlü", d: "düzenli", d_sik: "A" },
    { q: "'Improve' karşılığı?", a: "geliştirmek", b: "üzülmek", c: "katılmak", d: "saklamak", d_sik: "A" },
    { q: "'Unique' anlamı?", a: "eşsiz", b: "yaygın", c: "hızlı", d: "boyutlu", d_sik: "A" },
    { q: "'Patient' karşılığı?", a: "öfkeli", b: "sabırlı", c: "şaşkın", d: "korkak", d_sik: "B" },
    { q: "'Respect' anlamı?", a: "saygı", b: "korku", c: "kazanç", d: "para", d_sik: "A" },
    { q: "'Valuable' karşılığı?", a: "ucuz", b: "değerli", c: "hafif", d: "soluk", d_sik: "B" },
    { q: "'Opportunity' demek?", a: "fırsat", b: "yöntem", c: "deneme", d: "sebep", d_sik: "A" },
    { q: "'Curious' karşılığı?", a: "meraklı", b: "üzgün", c: "sıkıcı", d: "şanslı", d_sik: "A" },
    { q: "'Mention' anlamı?", a: "bahsetmek", b: "saklamak", c: "anlamak", d: "satmak", d_sik: "A" },
  ]);

  console.log("✓ Seed tamamlandı");
  console.log(`  Admin hesabı: ${adminEmail} (şifre .env içindeki ADMIN_PASSWORD)`);
  if (demoPassword) console.log(`  Demo hesabı:  demo@brainup.local (şifre .env içindeki DEMO_PASSWORD)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

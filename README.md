# BrainUp

Aktif öğrenme platformu — bilgi kartları (flip card) ve quizler.
Modüller: **Bilgi**, **Genel Kültür**, **Dil (İngilizce)**, **Yarışma**.

![BrainUp ana sayfası](docs/ana-sayfa.png)

| Quiz | Bilgi kartı | Yarışma |
|---|---|---|
| ![Quiz ekranı](docs/quiz.png) | ![Bilgi kartı](docs/bilgi-karti.png) | ![Yarışma ekranı](docs/yarisma.png) |

## Teknolojiler

- Next.js 16 (App Router, React 19)
- Tailwind CSS v4
- PostgreSQL + Prisma ORM 7 (pg adapter)
- Özel oturum yönetimi (jose + bcryptjs)
- Zod ile form doğrulama

## Geliştirme

İlk kez kurulum:

```bash
cp .env.example .env   # Ardından .env içindeki değerleri kendinize göre doldurun
npm install
npm run db:dev    # Yerel Prisma Postgres dev server (ayrı terminal)
npx prisma generate   # Prisma istemcisini oluştur
npm run db:push   # Şemayı veritabanına uygula
npm run db:seed   # Admin + örnek içerikleri yükle
```

Geliştirme sunucusunu başlat:

```bash
npm run dev
```

Tarayıcıda <http://localhost:3000> adresini aç.

### Üretim Build

```bash
npm run build
npm start
```

## Ortam Değişkenleri

`.env.example` dosyasını `.env` olarak kopyalayıp doldurun. `.env` asla repoya eklenmemelidir.

| Değişken | Açıklama |
| --- | --- |
| `DATABASE_URL` / `DIRECT_DATABASE_URL` | PostgreSQL bağlantı adresi |
| `SESSION_SECRET` | Oturum imzalama anahtarı (en az 32 karakter, rastgele). Üretmek için: `node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"` |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seed ile oluşturulan yönetici hesabı (şifre en az 12 karakter) |
| `DEMO_PASSWORD` | Opsiyonel. Tanımlanırsa `demo@brainup.local` demo hesabı oluşturulur. Üretimde boş bırakın. |

Kodda varsayılan şifre bulunmaz; hesaplar yalnızca `.env` içindeki değerlerle oluşturulur.

## Klasör Yapısı

```
app/
├── (root)        Ana sayfa, layout, globals
├── lib/          Prisma client, oturum, DAL, validators, modül helper'ları
├── components/   Navbar, Footer, FlipCard, QuizPlayer, vb.
├── actions/      Server actions (auth, quiz, admin, contact)
├── bilgi/        Bilgi modülü (kategori, kart, quiz)
├── genel-kultur/ Genel Kültür modülü
├── dil/          Dil modülü (kelimelik, quiz)
├── hazirla/      Üye quiz oluşturma
├── yarisma/      Tarayıcıda çoklu oyuncu yarışma
└── admin/        Yönetici paneli

prisma/
├── schema.prisma   Tüm modeller
└── seed.ts         Demo veri yükleyici
```

## Notlar

- Yarışma modülü tamamen client-side çalışır; sonuçlar sunucuya kaydedilmez.
- Tüm testler 10 sorudan oluşur. 10'dan fazla soru içeren paketlerde rastgele 10 seçilir.
- Üyelerin Hazırla ekranında 10 sorudan az içerikli paketler "yayında değil" uyarısıyla işaretlenir; topluluk listesinde de soru sayısı yazılı şekilde görünür.

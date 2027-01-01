<div align="center">
  <img src="public/favicon.svg" alt="Kariyol logosu" width="88" height="88" />

  <h1>Kariyol</h1>

  <p><strong>Kariyerinizde güvenli bir yol.</strong><br />
  Hesap gerektirmeyen, gizlilik odaklı CV oluşturma platformu.</p>

  <p>
    <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" />
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" />
    <img alt="TypeScript 5.8" src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Tailwind CSS 3.4" src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  </p>

  <p><a href="https://kariyol.vercel.app/"><strong>Canlı Demo</strong></a> · <a href="#turkish"><strong>Türkçe</strong></a> · <a href="#english"><strong>English</strong></a></p>
</div>

---

<a id="turkish"></a>

## Genel Bakış

Kariyol; CV oluşturma, düzenleme, canlı A4 önizleme ve PDF dışa aktarma adımlarını tek bir web uygulamasında birleştirir. CV kayıtları ve uygulama ayarları tarayıcınızda saklanır. Arayüz dili (Türkçe / İngilizce) ile CV belgesinin dili birbirinden bağımsız seçilir.

| 🔒 Gizlilik odaklı | 📄 10 profesyonel şablon | 🤖 İsteğe bağlı yapay zekâ |
| :---: | :---: | :---: |
| Hesap yok, veriler tarayıcıda | Canlı A4 önizleme ve PDF | Metin iyileştirme, analiz, ilan eşleştirme |

**İçindekiler:** [Özellikler](#özellikler) · [Ekran Görüntüleri](#ekran-görüntüleri) · [Gizlilik](#gizlilik-ve-veri-işleme) · [Mimari](#mimari) · [Kurulum](#kurulum) · [Yapılandırma](#yapılandırma) · [Katkı](#katkıda-bulunma) · [Lisans](#lisans)

## Özellikler

| Alan | Yetenekler |
| --- | --- |
| **CV yönetimi** | Oluşturma, düzenleme, çoğaltma, yeniden adlandırma |
| **Şablonlar** | ATS Classic, Modern Professional, Executive, Minimal, Creative, Academic, Compact, Corporate, Nordic, Timeline |
| **Önizleme ve çıktı** | Canlı A4 önizleme, yakınlaştırma, PDF indirme |
| **Veri yönetimi** | Otomatik kayıt, JSON yedekleme, içe aktarma ve geri yükleme |
| **Kariyol AI** | CV metni iyileştirme, analiz ve iş ilanıyla eşleştirme |
| **Deneyim** | Türkçe ve İngilizce arayüz, farklı ekran boyutlarına uyum |

## Ekran Görüntüleri

| Ana sayfa (masaüstü) | Ana sayfa (mobil, 430 px) |
| :---: | :---: |
| ![Masaüstü ana sayfa](docs/screenshots/landing-desktop.png) | ![Mobil ana sayfa](docs/screenshots/landing-mobile.png) |

### CV editörü (masaüstü)

<p align="center">
  <img src="https://github.com/user-attachments/assets/59111385-fb73-4e99-8d60-b40633453dcc" alt="Masaüstü CV editörü" width="100%" />
</p>

### CV editörü (mobil)

<p align="center">
  <img src="https://github.com/user-attachments/assets/630a3c91-2c89-4e80-bc09-e905c60c1272" alt="Mobil CV editörü" width="300" />
</p>

<details>
<summary><strong>Diğer ekranlar</strong></summary>

| Kontrol paneli | CV oluşturma penceresi |
| :---: | :---: |
| ![Kontrol paneli](docs/screenshots/dashboard.png) | ![CV oluşturma penceresi](docs/screenshots/create-cv-dialog.png) |

| Canlı A4 önizleme | Şablon galerisi |
| :---: | :---: |
| ![Canlı A4 önizleme](docs/screenshots/a4-live-preview.png) | ![Şablon galerisi](docs/screenshots/template-gallery.png) |

| Kariyol AI | Ayarlar |
| :---: | :---: |
| ![Kariyol AI](docs/screenshots/kariyol-ai.png) | ![Ayarlar](docs/screenshots/settings.png) |

</details>

## Gizlilik ve Veri İşleme

### Yerel depolama

- Kariyol hesabı gerekmez. CV kayıtları ve tercihler Dexie aracılığıyla IndexedDB'de tutulur; tema tercihi ayrıca `next-themes` tarafından `localStorage` alanına yazılır.
- Veriler JSON olarak yedeklenebilir, geri yüklenebilir ve ayarlardan temizlenebilir.
- Tarayıcı verileri silinirse CV kayıtları kaybolur. Uygulama, tarayıcı depolamasını ayrıca şifrelemez; veriler aynı origin'deki uygulama kodu tarafından erişilebilir.

### Yapay zekâ özellikleri

- Kullanımı isteğe bağlıdır; ilgili onay kutusu seçilmeden istek gönderilmez. Bu teknik kontrol tek başına hukuki dayanak veya yurt dışı aktarım uygunluğu değerlendirmesi değildir.
- Seçilen CV içeriği, sunucu tarafındaki API rotaları üzerinden Google Gemini'ye iletilir. Eşleştirme için eklenen iş ilanı metni/görseli de aktarılır; URL ile eşleştirmede sunucu ilan sayfasına istek yapar.
- Yapılandırılmış profil/iletişim alanları AI isteklerine eklenmez. Serbest metinler kişisel bilgi içerebileceğinden gönderim öncesinde gözden geçirilmelidir.
- Harici sağlayıcının veri işleme ve aktarım koşulları geçerlidir.
- Hız sınırlama için istek IP adresi geçici olarak sunucu belleğinde tutulur. Site ziyaretleri ve sayfa görüntülemeleri Vercel Analytics ile ölçülür.

### İzleme

Ziyaretçi ve sayfa görüntüleme ölçümü için Vercel Analytics kullanılır; reklam izleyicisi yapılandırılmamıştır. Vercel'in veri işleme/saklama koşulları ve üretimdeki çerez davranışı güncel sağlayıcı belgeleri ile dağıtım ayarlarından doğrulanmalıdır. Veri sorumlusu adı ve iletişim e-postası uygulamadaki `/privacy` sayfasında yer alır.

<details>
<summary><strong>Geliştirme ortamına ilişkin notlar</strong></summary>

- Next.js CLI, `dev` veya `build` sırasında anonim framework telemetrisi gönderebilir. Kapatmak için: `npx next telemetry disable`
- Yerel sunucuda Next.js HMR istemcisi `__next_hmr_refresh_hash__` geliştirme çerezini yazabilir. Bu, ürün takibi değildir.
- Üretim ortamındaki çerezler kaynak incelemesinde doğrulanmamıştır.

</details>

## Mimari

```mermaid
flowchart LR
    U[Kullanıcı] --> UI[Next.js arayüzü]
    UI <--> DB[(IndexedDB)]
    UI --> PDF[PDF çıktısı]
    UI -->|Onay sonrası| API[AI API rotaları]
    API --> G[Google Gemini]
    API -.->|URL ile eşleştirme| J[İş ilanı sayfası]
```

### Teknoloji yığını

| Teknoloji | Projedeki rolü |
| --- | --- |
| Next.js 15, React 19 | App Router, sayfalar ve kullanıcı arayüzü |
| TypeScript 5.8 | Tip güvenli uygulama kodu |
| Tailwind CSS 3.4 | Arayüz stilleri ve responsive yerleşim |
| Dexie 4 / IndexedDB | Tarayıcı içi veritabanı |
| Zustand 5 | İstemci tarafı durum yönetimi |
| Zod 3, React Hook Form 7 | Veri doğrulama ve formlar |
| dnd-kit | Sürükle-bırak etkileşimleri |
| `@react-pdf/renderer` | PDF üretimi |
| `@google/genai` | Sunucu tarafı Gemini entegrasyonu |
| Vitest 3, Testing Library | Otomatik testler |

### Proje yapısı

```text
src/
├── app/
│   ├── api/ai/          # AI durum, analiz, eşleştirme ve yeniden yazma rotaları
│   ├── cv/[id]/         # CV editörü
│   ├── dashboard/       # Kontrol paneli
│   ├── settings/        # Uygulama ayarları
│   └── page.tsx         # Ana sayfa
├── components/
│   ├── backup/          # JSON yedekleme ve geri yükleme
│   ├── cv-preview/      # Önizleme ve şablon bileşenleri
│   ├── dashboard/       # Panel, şablonlar ve oluşturma penceresi
│   ├── editor/          # CV editörü ve form bölümleri
│   ├── layout/          # Uygulama kabuğu ve logo
│   ├── pdf/             # PDF dokümanları ve indirme akışı
│   ├── settings/        # Ayarlar ekranı
│   └── ui/              # Paylaşılan arayüz bileşenleri
├── lib/
│   ├── ai/              # Gemini yapılandırması, servisler ve doğrulama
│   ├── i18n/            # Arayüz ve CV metinleri
│   ├── db.ts            # IndexedDB erişimi ve yedekleme
│   ├── schema.ts        # Zod şemaları ve veri tipleri
│   └── templates.ts     # Şablon metaverileri
└── store/               # CV ve ayar store'ları
```

## Kurulum

**Gereksinimler**

- Node.js `^18.18.0 || ^19.8.0 || >=20.0.0`
- npm
- Gemini API anahtarı (yalnızca AI özellikleri için, Google AI Studio'dan)

```bash
git clone https://github.com/azizcayirogluu/cvOlusturma.git
cd cvOlusturma
npm ci
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde açılır.

**Production**

```bash
npm run build
npm run start
```

## Yapılandırma

AI özellikleri için `.env.example` dosyasını `.env.local` olarak kopyalayın. AI kullanmayacaksanız bu adım gerekli değildir.

```dotenv
# İsteğe bağlı. Yol içermeyen bir HTTPS origin olmalıdır.
NEXT_PUBLIC_SITE_URL=https://kariyol.vercel.app
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_COMPLEX_MODEL=gemini-2.5-flash
AI_TIMEOUT_MS=45000
AI_RATE_LIMIT_MAX=20
AI_RATE_LIMIT_WINDOW_MS=60000
```

`NEXT_PUBLIC_SITE_URL`; canonical URL, sitemap ve structured data için kullanılır.

> [!WARNING]
> API anahtarını kaynak koda, README'ye, `.env.example` dosyasına veya `NEXT_PUBLIC_` önekli değişkenlere eklemeyin.

## Kalite Kontrolleri

| Komut | Açıklama |
| --- | --- |
| `npm run lint` | Kod standartları denetimi |
| `npm run typecheck` | Tip denetimi |
| `npm run test` | Testleri çalıştırır |
| `npm run test:watch` | Testleri izleme modunda çalıştırır |
| `npm run build` | Production derlemesi |

## Katkıda Bulunma

1. Değişikliğin kapsamını bir issue veya tartışma üzerinden netleştirin.
2. İlgili testleri, `npm run typecheck` ve `npm run lint` kontrollerini çalıştırın.
3. Pull request'te kullanıcıya görünen davranışı ve doğruladığınız komutları açıklayın.

Gizli anahtar veya gerçek kullanıcı CV'si eklemeyin.

## Lisans

Bu depo için henüz bir lisans dosyası tanımlanmamıştır. Kullanım ve dağıtım koşulları netleştirilmeden lisans hakkı verildiği varsayılmamalıdır.

---

<a id="english"></a>

# English

**A secure path through your career.** Kariyol is a privacy-focused CV builder that requires no account.

## Overview

Kariyol brings CV creation, editing, live A4 preview, and PDF export into one web app. CVs and preferences are stored in your browser. The interface language (Turkish / English) is independent from the language of each CV.

## Key Features

| Area | Capabilities |
| --- | --- |
| **CV management** | Create, edit, duplicate, rename |
| **Templates** | ATS Classic, Modern Professional, Executive, Minimal, Creative, Academic, Compact, Corporate, Nordic, Timeline |
| **Preview and export** | Live A4 preview, zoom, PDF download |
| **Data management** | Autosave, JSON backup, import and restore |
| **Kariyol AI** (optional) | Text rewriting, CV analysis, job-post matching |
| **Experience** | Turkish and English interface, responsive layout |

See the [screenshots](#ekran-görüntüleri) above.

## Privacy and Data Handling

- **Local storage:** CVs and preferences are kept in IndexedDB through Dexie; `next-themes` stores the theme in `localStorage`. Clearing browser data deletes them. The app adds no encryption to browser storage, which is accessible to application code on the same origin. Data can be exported, restored, or cleared.
- **AI consent:** AI is optional and no request is sent until the relevant consent box is selected. This technical gate does not by itself establish a lawful basis or international-transfer compliance.
- **AI data flow:** Selected CV content goes through server-side API routes to Google Gemini. Job matching may also send the supplied job text or image, or the server may fetch a supplied job URL. The provider's processing and transfer terms apply.
- **Personal information:** Structured profile and contact fields are omitted from AI payloads, but free text may contain personal information. Review it before sending.
- **Rate limiting:** The request IP address is held temporarily in server memory. Site visits and page views are measured with Vercel Analytics.
- **Analytics:** Vercel Analytics is used to measure visitors and page views. Its data processing and retention terms, and production cookie behavior, must be verified against current provider documentation and deployment settings. No advertising trackers are configured.
- **Development only:** Next.js CLI may collect anonymous telemetry (`npx next telemetry disable` turns it off), and the HMR client may set a `__next_hmr_refresh_hash__` cookie. The `/privacy` page shows the reported controller name and contact email.

## Technology

Next.js 15 (App Router) · React 19 · TypeScript 5.8 · Tailwind CSS 3.4 · Dexie 4 · Zustand 5 · Zod 3 · React Hook Form 7 · dnd-kit · `@react-pdf/renderer` · `@google/genai` · Vitest 3 · Testing Library

Pages and API routes live in `src/app`, UI in `src/components`, database, schemas, i18n and AI services in `src/lib`, and client state in `src/store`. See the [architecture diagram](#mimari).

## Getting Started

Requires Node.js `^18.18.0 || ^19.8.0 || >=20.0.0` and npm. A Gemini API key from Google AI Studio is needed only for AI features.

```bash
git clone https://github.com/azizcayirogluu/cvOlusturma.git
cd cvOlusturma
npm ci
npm run dev        # http://localhost:3000
```

For production, run `npm run build` and then `npm run start`.

To enable AI, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY`; see the [variable list](#yapılandırma). Never commit a real key or expose it through a `NEXT_PUBLIC_` variable.

## Contributing

Agree on the scope in an issue or discussion first. Run the relevant tests, `npm run typecheck`, and `npm run lint`, then describe user-visible changes and your checks in the pull request. Never include credentials or real user CV data.

## License

No license file has been defined for this repository yet. Please do not assume any usage or distribution rights until the terms are clarified.

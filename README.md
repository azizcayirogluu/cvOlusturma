<div align="center">
  <img src="public/favicon.svg" alt="Kariyol logo" width="72" height="72" />
  <h1>Kariyol</h1>
  <p><strong>Kariyerinizde güvenli bir yol.</strong></p>
  <p>Kontrolü sizde olan, gizlilik odaklı bir CV oluşturucu.</p>
  <p>
    <a href="#turkish">Türkçe</a> ·
    <a href="#english">English</a> ·
    <a href="#ekran-görüntüleri">Ekran görüntüleri</a> ·
    <a href="#screenshots">Screenshots</a>
  </p>
  <p>
    <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white" />
    <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white" />
  </p>
</div>

<a id="turkish"></a>

> **Demo:** A public demo URL is not configured in this repository. Run Kariyol locally using the instructions below.

## İçindekiler

- [Ekran görüntüleri](#ekran-görüntüleri)
- [Kariyol hakkında](#kariyol-hakkında)
- [Özellikler](#özellikler)
- [Gizlilik yaklaşımı](#gizlilik-yaklaşımı)
- [Teknoloji yığını](#teknoloji-yığını)
- [Mimari ve proje yapısı](#mimari-ve-proje-yapısı)
- [Başlarken](#başlarken)
- [Ortam değişkenleri](#ortam-değişkenleri)
- [Geliştirme ve kontroller](#geliştirme-ve-kontroller)
- [Yol haritası](#yol-haritası)
- [Katkıda bulunma](#katkıda-bulunma)
- [Lisans ve proje sahibi](#lisans-ve-proje-sahibi)
- [English](#english)

## Ekran görüntüleri

Görseller, `http://localhost:3000` üzerinde çalışan uygulamadan alınmıştır.

| Landing page — masaüstü | Landing page — mobil (430 px) |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![Kariyol landing page on desktop](docs/screenshots/landing-desktop.png) | ![Kariyol landing page on mobile](docs/screenshots/landing-mobile.png) |

| Dashboard                                            | CV oluşturma penceresi                                     |
| ---------------------------------------------------- | ---------------------------------------------------------- |
| ![Kariyol dashboard](docs/screenshots/dashboard.png) | ![Create CV dialog](docs/screenshots/create-cv-dialog.png) |

| CV editörü — masaüstü                                           | CV editörü — mobil                                            |
| --------------------------------------------------------------- | ------------------------------------------------------------- |
| ![CV editor on desktop](docs/screenshots/cv-editor-desktop.png) | ![CV editor on mobile](docs/screenshots/cv-editor-mobile.png) |

| Canlı A4 önizleme                                        | Şablon galerisi                                               |
| -------------------------------------------------------- | ------------------------------------------------------------- |
| ![Live A4 preview](docs/screenshots/a4-live-preview.png) | ![CV template gallery](docs/screenshots/template-gallery.png) |

| Kariyol AI                                             | Ayarlar                                            |
| ------------------------------------------------------ | -------------------------------------------------- |
| ![Kariyol AI section](docs/screenshots/kariyol-ai.png) | ![Kariyol settings](docs/screenshots/settings.png) |

## Kariyol hakkında

Kariyol, kullanıcıların CV oluşturup düzenlemesine, farklı A4 şablonlarında önizlemesine ve PDF olarak indirmesine yardımcı olan bir web uygulamasıdır. Hesap açmadan kullanılabilir; CV ve uygulama ayarları tarayıcının yerel veritabanında saklanır.

Uygulama, CV hazırlama ve dışa aktarma akışını tek yerde sunar. Türkçe ve İngilizce arayüzün yanı sıra CV belgesi için ayrı bir dil seçimi bulunur.

## Özellikler

- CV oluşturma, düzenleme, çoğaltma, yeniden adlandırma ve yönetme
- ATS Classic, Modern Professional, Executive, Minimal, Creative, Academic, Compact, Corporate, Nordic ve Timeline olmak üzere **10 CV şablonu**
- Düzenleme sırasında canlı A4 önizleme ve önizleme yakınlaştırma kontrolleri
- PDF indirme
- Türkçe ve İngilizce arayüz ile bağımsız CV dili seçimi
- CV ve ayarları tarayıcıda yerel saklama; otomatik kaydetme
- JSON yedekleme, içe aktarma ve geri yükleme
- İsteğe bağlı Kariyol AI ile CV metni iyileştirme, analiz ve iş ilanıyla eşleştirme
- Farklı ekran boyutlarına uyum sağlayan web arayüzü

## Gizlilik yaklaşımı

- Kariyol hesabı gerekmez. CV kayıtları ve uygulama tercihleri Dexie aracılığıyla tarayıcının IndexedDB alanında tutulur; tema tercihi ayrıca `next-themes` tarafından tarayıcı `localStorage` alanına yazılır.
- Kullanıcı, JSON yedeğiyle verilerini dışa aktarabilir veya uygulamaya geri yükleyebilir.
- CV kayıtları tarayıcı verileri silinirse kaybolur; uygulama ayarlarından yerel verileri temizleme ve JSON yedeği alma/geri yükleme seçenekleri bulunur. Tarayıcı depolaması uygulama tarafından ayrıca şifrelenmez.
- AI özellikleri isteğe bağlıdır. Arayüzde ilgili onay kutusu seçilmeden istek gönderilmez; bu teknik kontrol tek başına hukuki dayanak veya yurt dışı aktarım uygunluğu değerlendirmesi değildir. Seçilen CV içeriği Kariyol'un sunucu tarafındaki API rotalarından Google Gemini'ye iletilir; eşleştirme için eklenen iş ilanı metni/görseli de aktarılır. URL ile eşleştirmede sunucu ilan sayfasına istek yapar. Yapılandırılmış profil/iletişim alanları AI payload'larına eklenmez; ancak serbest metin kişisel bilgi içerebilir ve kullanıcı gönderimden önce incelemelidir.
- AI isteklerini hız sınırlamak için sunucu isteğin IP adresini geçici olarak bellekte kullanır; bu, analitik profil oluşturma değildir. Uygulama çerezi, ürün analitiği, reklam izleyicisi veya üçüncü taraf tarayıcı izleme SDK'sı yapılandırılmamıştır.
- Gemini API anahtarı yalnızca sunucu tarafında yapılandırılır; `NEXT_PUBLIC_` önekiyle istemciye açılmamalıdır.
- AI kullanımı sırasında harici sağlayıcının veri işlemesi ve aktarım koşulları geçerlidir; hassas bilgileri göndermeden önce kullanıcılar içeriği gözden geçirmelidir. Tarayıcıda saklanan veriler aynı origin'deki uygulama kodu tarafından erişilebilir.

Next.js CLI, geliştiriciler `dev` veya `build` komutlarını çalıştırırken anonim framework kullanım telemetrisi gönderebilir. Bu, Kariyol'un ziyaretçiler için uygulama içi analitiği değildir; geliştirici makinesinde `npx next telemetry disable` komutuyla kapatılabilir.

Yerel geliştirme sunucusunda Next.js HMR istemcisi `__next_hmr_refresh_hash__` adlı framework geliştirme çerezini yazabilir; bu Kariyol ürün takibi değildir. Üretim ortamındaki çerezler bu kaynak incelemesinde doğrulanmamıştır.

Sitedeki `/privacy` sayfası bildirilen veri sorumlusu adı ve iletişim e-postasını gösterir.

## Teknoloji yığını

| Teknoloji                 | Projedeki rolü                            |
| ------------------------- | ----------------------------------------- |
| Next.js 15, React 19      | App Router, sayfalar ve kullanıcı arayüzü |
| TypeScript 5.8            | Tip güvenli uygulama kodu                 |
| Tailwind CSS 3.4          | Arayüz stilleri ve responsive yerleşimler |
| Dexie 4 / IndexedDB       | Tarayıcı içi CV ve ayar veritabanı        |
| Zustand 5                 | İstemci tarafı uygulama durumu            |
| Zod 3, React Hook Form 7  | Veri doğrulama ve formlar                 |
| dnd-kit                   | Sürükle-bırak etkileşimleri               |
| `@react-pdf/renderer`     | PDF dokümanları oluşturma                 |
| `@google/genai`           | Sunucu tarafındaki Gemini AI entegrasyonu |
| Vitest 3, Testing Library | Otomatik testler                          |

## Mimari ve proje yapısı

Next.js App Router sayfaları `src/app` altında; ekran bileşenleri `src/components` içinde gruplanmıştır. CV verisi tarayıcıdaki IndexedDB üzerinden saklanır. AI entegrasyonu Next.js API rotalarından sunucu tarafına ayrılmıştır.

```text
src/
├── app/
│   ├── api/ai/          # AI durum, analiz, eşleştirme ve yeniden yazma rotaları
│   ├── cv/[id]/         # CV editörü
│   ├── dashboard/       # CV dashboard'u
│   ├── settings/        # Uygulama ayarları
│   └── page.tsx         # Landing page
├── components/
│   ├── backup/          # JSON yedekleme ve geri yükleme
│   ├── cv-preview/      # CV önizleme ve şablon bileşenleri
│   ├── dashboard/       # Dashboard, şablonlar ve oluşturma penceresi
│   ├── editor/          # CV editörü ve form bölümleri
│   ├── layout/          # Uygulama kabuğu ve logo
│   ├── pdf/             # PDF dokümanları ve indirme akışı
│   ├── settings/        # Ayarlar ekranı
│   └── ui/              # Paylaşılan arayüz bileşenleri
├── lib/
│   ├── ai/              # Gemini yapılandırması, servisler ve doğrulama
│   ├── i18n/             # Arayüz ve CV metinleri
│   ├── db.ts             # IndexedDB erişimi ve yedekleme işlemleri
│   ├── schema.ts         # Zod şemaları ve uygulama veri tipleri
│   └── templates.ts      # CV şablon metaverileri
└── store/                # İstemci tarafı CV ve ayar store'ları
```

## Başlarken

### Gereksinimler

- Next.js 15 ile uyumlu Node.js sürümü (kurulu Next.js sürümü: `^18.18.0 || ^19.8.0 || >=20.0.0`)
- npm
- Kariyol AI kullanımı için Google AI Studio'dan alınmış bir Gemini API anahtarı (isteğe bağlı)

### Kurulum ve çalıştırma

```bash
git clone <repository-url>
cd kariyol
npm ci
npm run dev
```

Uygulamayı [http://localhost:3000](http://localhost:3000) adresinde açın. Repository için doğrulanmış bir URL bu çalışma alanında bulunmadığından `git clone` satırındaki `<repository-url>` değerini kendi depo adresinizle değiştirin.

### Production

```bash
npm run build
npm run start
```

## Ortam değişkenleri

`.env.example`, isteğe bağlı sunucu tarafı AI yapılandırmasını gösterir. AI özelliklerini kullanacaksanız dosyayı `.env.local` olarak kopyalayıp `GEMINI_API_KEY` değerini yerel ortamınızda ayarlayın. `NEXT_PUBLIC_SITE_URL` canonical URL, sitemap ve structured data için isteğe bağlı üretim origin'ini belirler; varsayılan değer `https://kariyol.vercel.app` şeklindedir. API anahtarını kaynak koda, README'ye veya `NEXT_PUBLIC_` değişkenlerine koymayın.

```dotenv
# Optional. Must be an HTTPS origin without a path.
NEXT_PUBLIC_SITE_URL=https://kariyol.vercel.app
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_COMPLEX_MODEL=gemini-2.5-flash
AI_TIMEOUT_MS=45000
AI_RATE_LIMIT_MAX=20
AI_RATE_LIMIT_WINDOW_MS=60000
```

AI kullanmayacaksanız bu değişkenleri tanımlamanız gerekmez. Gerçek anahtarınızı `.env.example` dosyasına eklemeyin.

## Geliştirme ve kontroller

Komutlar `package.json` içindeki mevcut script'lerle eşleşir:

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

Testleri izleme modunda çalıştırmak için `npm run test:watch` kullanın.

## Yol haritası

Depoda doğrulanabilir, yayımlanmış bir yol haritası bulunmuyor. Bu README yeni geliştirmeleri tamamlanmış veya planlanmış gibi sunmaz.

## Katkıda bulunma

Katkı göndermeden önce değişikliğin kapsamını bir issue veya tartışma üzerinden netleştirin. Pull request'inizde kullanıcıya görünen davranışı ve doğruladığınız komutları açıklayın; kod değişiklikleri için ilgili testleri, `npm run typecheck` ve `npm run lint` kontrollerini çalıştırın. Gizli anahtar veya gerçek kullanıcı CV'si eklemeyin.

## Lisans ve proje sahibi

Çalışma alanında kök dizinde bir lisans dosyası veya doğrulanmış proje sahibi bilgisi bulunmuyor. Bu nedenle burada lisans ya da yazar atfı ilan edilmemiştir; kullanım ve dağıtım koşulları netleştirilmelidir.

---

<a id="english"></a>

## English

### Kariyol

**A secure path through your career.**

Kariyol is a privacy-focused CV builder for creating, editing, previewing, and exporting CVs as PDFs. It works without an account and stores CVs and app preferences in the browser. The interface and CV document can use different languages.

> **Live demo:** No verified public demo URL is configured for this repository. Follow [Getting started](#getting-started) to run it locally.

### Screenshots

These screenshots are captured from the running application at `http://localhost:3000`.

| Landing page — desktop | Landing page — mobile (430 px) |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![Kariyol landing page on desktop](docs/screenshots/landing-desktop.png) | ![Kariyol landing page on mobile](docs/screenshots/landing-mobile.png) |

| Dashboard                                            | Create CV dialog                                           |
| ---------------------------------------------------- | ---------------------------------------------------------- |
| ![Kariyol dashboard](docs/screenshots/dashboard.png) | ![Create CV dialog](docs/screenshots/create-cv-dialog.png) |

| CV editor — desktop                                             | CV editor — mobile                                            |
| --------------------------------------------------------------- | ------------------------------------------------------------- |
| ![CV editor on desktop](docs/screenshots/cv-editor-desktop.png) | ![CV editor on mobile](docs/screenshots/cv-editor-mobile.png) |

| Live A4 preview                                          | Template gallery                                              |
| -------------------------------------------------------- | ------------------------------------------------------------- |
| ![Live A4 preview](docs/screenshots/a4-live-preview.png) | ![CV template gallery](docs/screenshots/template-gallery.png) |

| Kariyol AI                                             | Settings                                           |
| ------------------------------------------------------ | -------------------------------------------------- |
| ![Kariyol AI section](docs/screenshots/kariyol-ai.png) | ![Kariyol settings](docs/screenshots/settings.png) |

### About Kariyol

Kariyol brings CV creation, editing, template previews, and PDF export into one web app. No account is required. CVs and preferences are stored in the browser, and the interface language is independent from the language of each CV.

### Features

- Create, edit, duplicate, rename, and manage CVs
- Ten templates: ATS Classic, Modern Professional, Executive, Minimal, Creative, Academic, Compact, Corporate, Nordic, and Timeline
- Live A4 preview with zoom controls
- PDF export
- Turkish and English interface, with a separate CV language setting
- Local browser storage with automatic saves
- JSON backup, import, and restore
- Optional Kariyol AI for rewriting CV text, analysis, and job-post matching
- Responsive web interface

### Privacy first

Kariyol does not require an account. CV records and app preferences are stored in browser IndexedDB through Dexie; `next-themes` also stores the theme preference in browser `localStorage`. Clearing browser data deletes local CVs and settings, and the app does not add application-level encryption to browser storage. Users can export or restore their data as JSON.

AI is optional. The UI blocks requests until the user selects the relevant consent checkbox; this technical gate is not itself a determination of the lawful basis or international-transfer compliance. Selected CV content is sent through the app's server-side API routes to Google Gemini; job-matching requests may also include the supplied job text/image, or the server may fetch a supplied job URL. Structured profile/contact fields are omitted from AI payloads, but free text may contain personal information and should be reviewed before sending. AI rate limiting temporarily uses the request IP address in server memory. No Kariyol product cookies, product analytics, advertising trackers, or third-party browser tracking SDKs are configured. The Gemini key is configured server-side and must never be exposed through a `NEXT_PUBLIC_` variable. Users should review the content they choose to send and the provider's current processing terms.

Next.js CLI may collect anonymous framework telemetry when developers run `dev` or `build`; this is separate from the Kariyol application and its visitors. Developers can opt out with `npx next telemetry disable`.

In the local development server, Next.js's HMR client may set a framework-only `__next_hmr_refresh_hash__` cookie; it is not Kariyol product tracking. Production cookie behavior was not verified in this source audit.

The site's `/privacy` page shows the reported controller name and contact email.

### Tech stack

| Technology                   | Role                           |
| ---------------------------- | ------------------------------ |
| Next.js 15 and React 19      | App Router, pages, and UI      |
| TypeScript 5.8               | Typed application code         |
| Tailwind CSS 3.4             | Styling and responsive layouts |
| Dexie 4 / IndexedDB          | Local CV and settings database |
| Zustand 5                    | Client-side state              |
| Zod 3 and React Hook Form 7  | Validation and forms           |
| dnd-kit                      | Drag-and-drop interactions     |
| `@react-pdf/renderer`        | PDF document generation        |
| `@google/genai`              | Server-side Gemini integration |
| Vitest 3 and Testing Library | Automated tests                |

### Architecture and project structure

Next.js App Router pages live in `src/app`; UI is grouped under `src/components`. CV data is stored locally in IndexedDB. AI integrations are handled server-side through Next.js API routes.

```text
src/
├── app/                 # Landing page, dashboard, editor, settings, AI API routes
├── components/          # Layout, editor, dashboard, templates, PDF, and UI
├── lib/                 # Database, schemas, i18n, templates, and AI services
└── store/               # Client-side CV and settings stores
```

### Getting started

#### Requirements

- A Node.js version supported by Next.js 15 (the installed Next.js version requires `^18.18.0 || ^19.8.0 || >=20.0.0`)
- npm
- A Gemini API key from Google AI Studio if you want to use Kariyol AI (optional)

#### Install and run

```bash
git clone <repository-url>
cd kariyol
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Replace `<repository-url>` with the actual repository URL; a verified remote URL is not available in this workspace.

#### Production

```bash
npm run build
npm run start
```

### Environment variables

`.env.example` documents the optional server-side AI settings. To enable AI, copy it to `.env.local` and set `GEMINI_API_KEY` locally. `NEXT_PUBLIC_SITE_URL` optionally sets the canonical origin used by metadata, the sitemap, and structured data; the default is `https://kariyol.vercel.app`. Never commit a real key or expose it through a `NEXT_PUBLIC_` variable.

```dotenv
# Optional. Must be an HTTPS origin without a path.
NEXT_PUBLIC_SITE_URL=https://kariyol.vercel.app
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_COMPLEX_MODEL=gemini-2.5-flash
AI_TIMEOUT_MS=45000
AI_RATE_LIMIT_MAX=20
AI_RATE_LIMIT_WINDOW_MS=60000
```

The app can be used without these variables if you do not need AI features.

### Development and checks

These commands are defined in `package.json`:

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
```

Use `npm run test:watch` to run tests in watch mode.

### Roadmap

No verifiable, published roadmap was found in the repository. This README does not present unconfirmed future work as planned.

### Contributing

Please clarify the scope of a proposed change in an issue or discussion before submitting a pull request. Describe user-visible changes and the checks you ran. For code changes, run the relevant tests, `npm run typecheck`, and `npm run lint`. Do not include credentials or real user CV data.

### License and author

No root-level license file or verified project-owner details were found in the workspace. No license or author attribution is claimed here; please clarify the applicable usage and distribution terms before relying on them.

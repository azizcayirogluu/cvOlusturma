"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  FileCode2,
  FileDown,
  FilePlus2,
  Globe2,
  GripVertical,
  LayoutTemplate,
  LockKeyhole,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Wand2,
  X,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { TemplateSchematic } from "@/components/dashboard/create-cv-dialog";
import { Button } from "@/components/ui/button";
import { TEMPLATES } from "@/lib/templates";
import { useSettingsStore } from "@/store/settings-store";
import { cn } from "@/lib/utils";
import type { TemplateId } from "@/lib/schema";

const HERO_PREVIEW_TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: "modern-professional", label: "Modern" },
  { id: "corporate", label: "Corporate" },
  { id: "creative", label: "Creative" },
  { id: "ats-classic", label: "ATS Classic" },
];

const content = {
  tr: {
    nav: {
      features: "Özellikler",
      templates: "Şablonlar",
      ai: "Kariyol AI",
      privacy: "Gizlilik",
      faq: "SSS",
      open: "CV oluşturmaya başla",
    },
    hero: {
      eyebrow: "Kariyeriniz için sade ve güvenli bir başlangıç",
      title: "Kariyerinizi,\doğru şekilde anlatın..",
      desc: "Deneyiminizi net anlatan, profesyonel görünen CV’nizi kendi cihazınızda hazırlayın. 10 modern A4 şablon, canlı önizleme ve isteğe bağlı Kariyol AI desteğiyle kontrol hep sizde.",
      create: "Ücretsiz CV oluştur",
      explore: "Şablonları keşfet",
      freeLine:
        "CV oluşturma ve PDF indirme dahil hiçbir aşamada ücret alınmaz.",
      chips: [
        "Hesap gerekmez",
        "CV'ler yerel saklanır",
        "Türkçe & İngilizce",
        "Gerçek A4 PDF",
      ],
      localBadge: "CV'ler yerel saklanır",
      pdfBadge: "PDF olarak indirin",
      tryStyle: "Düzen önizleme:",
    },
    preview: {
      name: "Deniz Yılmaz",
      role: "Ürün Tasarımcısı",
      profile: "ÖZET",
      exp: "İŞ DENEYİMİ",
      education: "EĞİTİM",
      skills: "YETENEKLER",
      summary:
        "Kullanıcı odaklı dijital ürünleri anlaşılır ve erişilebilir deneyimlere dönüştürüyorum.",
      role1: "Kıdemli Ürün Tasarımcısı",
      company1: "Kuzey Stüdyo · 2021 — Devam",
      role2: "Ürün Tasarımcısı",
      company2: "Mavi Teknoloji · 2018 — 2021",
      location: "İstanbul",
      edu1: "Bilgisayar Mühendisliği",
      edu2: "İTÜ · 2014 — 2018",
    },
    stats: [
      {
        value: "10 A4",
        label: "Profesyonel Şablon",
        desc: "Sektör ve role özel yerleşimler",
      },
      {
        value: "TR / EN",
        label: "Bağımsız Dil Desteği",
        desc: "Arayüz ve CV dili ayrı yönetilir",
      },
      {
        value: "Anında",
        label: "Otomatik Kayıt",
        desc: "Değişiklikler tarayıcınızda tutulur",
      },
      {
        value: "%100",
        label: "Ücretsiz & Reklamsız",
        desc: "Limitsiz CV oluşturma ve PDF indirme",
      },
    ],
    features: {
      eyebrow: "TEKNİK ALTYAPI & DENEYİM",
      title: "Profesyonel bir CV için ihtiyacınız olan her şey.",
      desc: "Karmaşık tasarım araçlarına gerek kalmadan sade bir çalışma alanında hazırlayın, önizleyin ve dışa aktarın.",
      items: [
        {
          icon: Eye,
          title: "Canlı A4 Önizleme",
          desc: "Yazdığınız her satırı gerçek A4 ölçülerinde anında görün; sayfa taşmalarını ve boşlukları indirmeden kontrol edin.",
        },
        {
          icon: GripVertical,
          title: "Sürükle-Bırak Bölüm Yönetimi",
          desc: "Kişisel bilgilerden özel bölümlere kadar 9 bölümü dilediğiniz gibi sıralayın, istemediklerinizi tek tıkla gizleyin.",
        },
        {
          icon: FileDown,
          title: "Temiz & Çok Sayfalı PDF",
          desc: "Türkçe karakter desteği, tıklanabilir iletişim bağlantıları ve kesintisiz çok sayfalı belge akışıyla gerçek PDF çıktısı.",
        },
        {
          icon: Sparkles,
          title: "İsteğe Bağlı Kariyol AI",
          desc: "Özetinizi güçlendirin, CV’nizi analiz edin ve iş ilanına göre uyarlayın. Açık onayınız olmadan hiçbir veri gönderilmez.",
        },
        {
          icon: FileCode2,
          title: "JSON Yedekleme & Geri Yükleme",
          desc: "Tüm özgeçmişlerinizi tek bir JSON dosyasında dışa aktarın, farklı cihazda veya tarayıcıda saniyeler içinde geri yükleyin.",
        },
        {
          icon: LayoutTemplate,
          title: "Mobil, Tablet ve Masaüstü Uyumu",
          desc: "Hem bilgisayarda yan yana düzenleme hem de telefonda hızlı düzenle/önizle geçişiyle her ekranda rahat kullanım.",
        },
      ],
    },
    templates: {
      eyebrow: "SİZE UYGUN BİR DÜZEN",
      title: "İçeriğiniz öne çıksın.",
      desc: "On farklı yerleşim yaklaşımı, aynı özenli ve okunabilir A4 PDF çıktısı.",
      cta: "Galeriyi aç",
    },
    ai: {
      eyebrow: "KARİYOL AI",
      title: "CV’nizi bir adım ileri taşıyın.",
      desc: "Mevcut bilgilerinizi kullanarak daha net, ölçülebilir ve hedef role uygun bir anlatım oluşturun. AI özellikleri yalnızca siz onay verdiğinizde çalışır.",
      points: [
        [
          "Metin geliştirme",
          "Özet, iş deneyimi, proje ve beceri açıklamalarını profesyonel bir dile taşıyın.",
        ],
        [
          "CV analizi",
          "Eksik bilgileri, anlatım tekrarlarını ve ATS uyumluluğunu gerçek içerik üzerinden inceleyin.",
        ],
        [
          "İş ilanına göre uyarlama",
          "İlan metni veya ekran görüntüsünü karşılaştırıp öne çıkarmanız gereken noktaları görün.",
        ],
      ],
      privacyNote:
        "AI içeriği yalnızca onayınızla Kariyol API'si üzerinden Google Gemini'ye iletilir. Yapılandırılmış iletişim alanları eklenmez; serbest metin kişisel bilgi içerebilir, göndermeden önce kontrol edin.",
      cta: "AI ile CV düzenle",
      mockBadge: "Arayüz Örneği",
      mockTitle: "Öneri — kabul etmeden metniniz değişmez",
      mockBeforeLabel: "Mevcut metin",
      mockBefore:
        "Satış raporlarını takip ettim ve stok planlamasına yardımcı oldum.",
      mockAfterLabel: "AI önerisi",
      mockAfter:
        "Günlük satış ve stok raporlarını analiz ederek tedarik planlamasına katkı sağladım; kritik ürünlerde stok kesintilerini azalttım.",
      mockAccept: "Öneriyi kabul et",
      mockEdit: "Düzenle",
      mockReject: "Reddet",
    },
    how: {
      eyebrow: "KARMAŞIK DEĞİL",
      title: "Üç adımda hazır.",
      steps: [
        {
          title: "Bilgilerinizi ekleyin",
          desc: "Deneyim, eğitim, yetenek ve projelerinizi sade formlarla hızlıca doldurun.",
        },
        {
          title: "Şablonunuzu seçin",
          desc: "10 farklı şablon arasında anlık geçiş yapın, vurgu rengini ve sıralamayı ayarlayın.",
        },
        {
          title: "PDF olarak indirin",
          desc: "Başvurunuza hazır, temiz ve düzenli adlandırılmış A4 PDF çıktınızı alın.",
        },
      ],
    },
    privacy: {
      title: "Özgeçmişiniz, sizin kontrolünüzde.",
      desc: "CV kayıtları bu tarayıcıdaki IndexedDB alanında saklanır; Kariyol'da hesap veya CV bulut veritabanı yoktur. AI özelliğini kullanıp ilgili onay kutusunu işaretlerseniz seçilen içerik Kariyol API'si üzerinden Google Gemini'ye gönderilir. Tarayıcı verileri silinirse CV'ler de silinir; JSON yedeğiyle geri yükleyebilirsiniz.",
      benefits: [
        {
          title: "Yerel saklama",
          desc: "CV verileri bu tarayıcıdaki IndexedDB alanında tutulur.",
        },
        {
          title: "Üyelik yok",
          desc: "E-posta veya hesap açmadan doğrudan başlayın.",
        },
        {
          title: "Kontrol sizde",
          desc: "PDF indirin veya JSON yedeğinizi kendiniz alın.",
        },
      ],
    },
    faq: {
      eyebrow: "MERAK EDİLENLER",
      title: "Sıkça sorulan sorular.",
      items: [
        {
          q: "Kariyol gerçekten ücretsiz mi?",
          a: "Evet. CV oluşturma, tüm 10 şablonu kullanma, JSON yedekleme ve PDF indirme dahil hiçbir aşamada ücret alınmaz ve filigran eklenmez.",
        },
        {
          q: "CV bilgilerim nerede saklanıyor?",
          a: "CV kayıtları bu tarayıcının IndexedDB alanında tutulur; hesap veya CV bulut veritabanı yoktur. AI'yi kullanıp onay verdiğinizde, ilgili CV içeriği Kariyol API'si üzerinden Google Gemini'ye gönderilir.",
        },
        {
          q: "Kariyol AI kullandığımda verilerim nasıl işleniyor?",
          a: "AI isteğe bağlıdır. Onayınızla seçtiğiniz CV içeriği ve eşleştirme için sağladığınız ilan verisi Kariyol API'si üzerinden Google Gemini'ye iletilir; URL kullanırsanız sunucu ilan sayfasına istek yapar. Yapılandırılmış profil/iletişim alanları eklenmez, ancak serbest metin kişisel bilgi içerebilir; göndermeden önce kontrol edin.",
        },
        {
          q: "Tarayıcı verilerimi temizlersem CV’lerim silinir mi?",
          a: "Evet, veriler yerel olarak tutulduğu için tarayıcı verilerini silmek CV’leri kaldırır. Ayarlar veya editör üzerinden JSON yedeğinizi düzenli indirerek güvenle geri yükleyebilirsiniz.",
        },
        {
          q: "Arayüz Türkçe iken İngilizce CV hazırlayabilir miyim?",
          a: "Evet. Uygulama dili ile CV dili birbirinden tamamen bağımsızdır. İsterseniz aynı CV’yi kopyalayıp farklı dil ve şablonda düzenleyebilirsiniz.",
        },
      ],
    },
    final: {
      title: "Kariyeriniz için ilk adımı atın.",
      desc: "Hesap oluşturmanıza gerek yok. Ücretsiz CV çalışma alanınızı açın, özgeçmişinizi hazırlamaya başlayın.",
      primary: "Ücretsiz CV oluştur",
      secondary: "Çalışma alanını aç",
    },
    footer: {
      slogan: "Kariyerinizde güvenli bir yol.",
      product: "Ürün",
      privacy: "Gizlilik & Kontrol",
      notice: "Gizlilik bildirimi",
      settings: "Ayarlar",
      badge: "Özgeçmişiniz, sizin kontrolünüzde.",
      items: ["Yerel saklama (IndexedDB)", "Üyelik gerekmez", "JSON yedekleme"],
    },
  },
  en: {
    nav: {
      features: "Features",
      templates: "Templates",
      ai: "Kariyol AI",
      privacy: "Privacy",
      faq: "FAQ",
      open: "Start building your CV",
    },
    hero: {
      eyebrow: "A clear, private start for your career",
      title: "Tell your career story\nthe right way.",
      desc: "Build a professional CV that tells your story clearly, right on your device. 10 modern A4 templates, live preview, and optional Kariyol AI assistance — always under your control.",
      create: "Create a free CV",
      explore: "Explore templates",
      freeLine:
        "Completely free. No charges at any point, including CV creation and PDF downloads.",
      chips: [
        "No account",
        "CVs stored locally",
        "Turkish & English",
        "True A4 PDF",
      ],
      localBadge: "CVs stored locally",
      pdfBadge: "Download as PDF",
      tryStyle: "Preview layout:",
    },
    preview: {
      name: "Deniz Yılmaz",
      role: "Product Designer",
      profile: "SUMMARY",
      exp: "EXPERIENCE",
      education: "EDUCATION",
      skills: "SKILLS",
      summary:
        "I turn user-focused digital products into clear and accessible experiences.",
      role1: "Senior Product Designer",
      company1: "North Studio · 2021 — Present",
      role2: "Product Designer",
      company2: "Blue Technology · 2018 — 2021",
      location: "Istanbul, Turkey",
      edu1: "Computer Engineering",
      edu2: "ITU · 2014 — 2018",
    },
    stats: [
      {
        value: "10 A4",
        label: "Professional Templates",
        desc: "Layouts for different industries and roles",
      },
      {
        value: "TR / EN",
        label: "Independent Language Support",
        desc: "UI and CV language stay separate",
      },
      {
        value: "Instant",
        label: "Autosave",
        desc: "Changes persist in your browser",
      },
      {
        value: "100%",
        label: "Free & Ad-Free",
        desc: "Unlimited CVs and PDF exports",
      },
    ],
    features: {
      eyebrow: "CRAFTED FOR CLARITY",
      title: "Everything you need for a standout CV.",
      desc: "Write, organize, preview, and export inside a calm workspace — without wrestling with complex design tools.",
      items: [
        {
          icon: Eye,
          title: "Live A4 Preview",
          desc: "See every line update in real A4 proportions and catch page breaks or spacing issues before exporting.",
        },
        {
          icon: GripVertical,
          title: "Drag-and-Drop Sections",
          desc: "Reorder 9 sections from personal details to custom blocks, and hide anything you do not need with one click.",
        },
        {
          icon: FileDown,
          title: "Clean Multi-Page PDF",
          desc: "Full support for Turkish characters, clickable contact links, and a seamless multi-page PDF.",
        },
        {
          icon: Sparkles,
          title: "Optional Kariyol AI",
          desc: "Polish wording, analyze your CV, and align it to job posts. Nothing is ever sent without your explicit consent.",
        },
        {
          icon: FileCode2,
          title: "JSON Backup & Restore",
          desc: "Export all your CVs in a single JSON file and restore them on another browser or device.",
        },
        {
          icon: LayoutTemplate,
          title: "Mobile, Tablet & Desktop Ready",
          desc: "Side-by-side editing on desktop and effortless edit/preview switching on phones and tablets.",
        },
      ],
    },
    templates: {
      eyebrow: "A LAYOUT THAT FITS",
      title: "Let your experience stand out.",
      desc: "Ten distinct structural approaches, with the same considered A4 PDF output.",
      cta: "Open gallery",
    },
    ai: {
      eyebrow: "KARİYOL AI",
      title: "Take your CV one step further.",
      desc: "Use your existing details to create clearer, measurable statements tailored to your target role. AI runs only with your approval.",
      points: [
        [
          "Text refinement",
          "Strengthen your summary, experience bullets, projects, and skill descriptions.",
        ],
        [
          "CV analysis",
          "Spot missing details, repetition, and ATS compatibility based on your actual content.",
        ],
        [
          "Job description matching",
          "Compare a job post text or screenshot to highlight the strengths that matter most.",
        ],
      ],
      privacyNote:
        "AI content is sent through Kariyol's API to Google Gemini only with your consent. Structured contact fields are omitted, but free text may contain personal details; review it before sending.",
      cta: "Edit CV with AI",
      mockBadge: "Interface Preview",
      mockTitle: "Suggestion — your text won't change until accepted",
      mockBeforeLabel: "Current text",
      mockBefore: "Tracked sales reports and helped with stock planning.",
      mockAfterLabel: "AI suggestion",
      mockAfter:
        "Analyzed daily sales and inventory reports to support replenishment planning, reducing stockouts on priority items.",
      mockAccept: "Accept suggestion",
      mockEdit: "Edit",
      mockReject: "Dismiss",
    },
    how: {
      eyebrow: "STRAIGHTFORWARD",
      title: "Ready in three steps.",
      steps: [
        {
          title: "Add your details",
          desc: "Fill in experience, education, skills, and projects using clean, focused forms.",
        },
        {
          title: "Choose a template",
          desc: "Switch between 10 layouts instantly, tune accent colors, and order sections.",
        },
        {
          title: "Download as PDF",
          desc: "Get a crisp, cleanly named A4 PDF ready to attach to your next application.",
        },
      ],
    },
    privacy: {
      title: "Your CV, under your control.",
      desc: "CV records are stored in this browser's IndexedDB; Kariyol has no account system or cloud CV database. If you choose an AI feature and check its consent box, selected content is sent through Kariyol's API to Google Gemini. Clearing browser data deletes your CVs; restore them from a JSON backup.",
      benefits: [
        {
          title: "Local storage",
          desc: "CV data stays in this browser’s IndexedDB storage.",
        },
        {
          title: "No account",
          desc: "Start right away without an email or account.",
        },
        {
          title: "You’re in control",
          desc: "Download a PDF or create your own JSON backup.",
        },
      ],
    },
    faq: {
      eyebrow: "COMMON QUESTIONS",
      title: "Frequently asked questions.",
      items: [
        {
          q: "Is Kariyol really free?",
          a: "Yes. Creating CVs, using all 10 templates, JSON backups, and watermark-free PDF downloads are completely free.",
        },
        {
          q: "Where is my CV data stored?",
          a: "CV records are stored in this browser's IndexedDB; there are no accounts or cloud CV database. If you use AI and give consent, the relevant CV content is sent through Kariyol's API to Google Gemini.",
        },
        {
          q: "How is my data handled when I use Kariyol AI?",
          a: "AI is optional. With your consent, selected CV content and any job data you provide for matching are sent through Kariyol's API to Google Gemini; URL mode makes a server request to that page. Structured profile/contact fields are omitted, but free text may contain personal details, so review it before sending.",
        },
        {
          q: "Will clearing browser data delete my CVs?",
          a: "Yes, because data lives locally in your browser. Download a JSON backup periodically from Settings or the editor to restore safely anytime.",
        },
        {
          q: "Can I build an English CV while using the Turkish interface?",
          a: "Yes. Interface language and CV language are completely independent, so you can duplicate and tailor versions in either language.",
        },
      ],
    },
    final: {
      title: "Take the first step in your career.",
      desc: "Open your free CV workspace and start building your CV — no account required.",
      primary: "Start creating your CV",
      secondary: "Open your workspace",
    },
    footer: {
      slogan: "A secure path for your career.",
      product: "Product",
      privacy: "Privacy & Control",
      notice: "Privacy notice",
      settings: "Settings",
      badge: "Your CV, under your control.",
      items: [
        "Local storage (IndexedDB)",
        "No account required",
        "JSON backup",
      ],
    },
  },
} as const;

function HeroResumeCard({
  templateId,
  t,
}: {
  templateId: TemplateId;
  t: (typeof content)["tr"] | (typeof content)["en"];
}) {
  const isCreative = templateId === "creative";
  const isCorporate = templateId === "corporate";
  const isAts = templateId === "ats-classic";

  return (
    <div
      aria-label="CV preview"
      className={cn(
        "relative mx-auto w-[min(100%,415px)] overflow-hidden rounded-sm bg-white text-[#263445] shadow-[0_24px_70px_rgba(18,43,69,.18)] transition-all duration-300",
        !isCreative && "rotate-[1.2deg] hover:rotate-0",
      )}
    >
      {isCorporate ? (
        <div className="bg-[#122B45] px-7 py-5 text-white">
          <p className="text-[20px] font-bold tracking-tight">
            {t.preview.name}
          </p>
          <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[.16em] text-[#70d7bd]">
            {t.preview.role}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-3 text-[8px] text-white/75">
            <span>name@email.com</span>
            <span>{t.preview.location}</span>
            <span>linkedin.com/in/...</span>
          </div>
        </div>
      ) : isCreative ? (
        <div className="grid grid-cols-12 min-h-[372px]">
          <div className="col-span-4 bg-[#122B45] p-5 text-white space-y-4">
            <div className="h-10 w-10 rounded-lg bg-[#36B69A] flex items-center justify-center text-sm font-bold">
              DY
            </div>
            <div>
              <p className="text-[14px] font-bold leading-tight">
                {t.preview.name}
              </p>
              <p className="mt-1 text-[8.5px] uppercase tracking-[.14em] text-[#70d7bd]">
                {t.preview.role}
              </p>
            </div>
            <div className="space-y-1 text-[7.5px] text-white/70 border-t border-white/15 pt-3">
              <p>name@email.com</p>
              <p>{t.preview.location}</p>
              <p>linkedin.com/in/...</p>
            </div>
            <div className="space-y-1.5 border-t border-white/15 pt-3">
              <p className="text-[7.5px] font-bold tracking-[.16em] text-[#70d7bd]">
                {t.preview.skills}
              </p>
              <div className="flex flex-wrap gap-1">
                {["Figma", "Research", "UI"].map((s) => (
                  <span
                    key={s}
                    className="rounded-sm bg-white/10 px-1.5 py-0.5 text-[7px] text-white/90"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="col-span-8 p-6 space-y-4">
            <section>
              <p className="text-[8px] font-bold tracking-[.18em] text-[#218c79]">
                {t.preview.profile}
              </p>
              <p className="mt-1.5 text-[9px] leading-relaxed text-[#536273]">
                {t.preview.summary}
              </p>
            </section>
            <section>
              <p className="text-[8px] font-bold tracking-[.18em] text-[#218c79]">
                {t.preview.exp}
              </p>
              <p className="mt-2 text-[9px] font-semibold">{t.preview.role1}</p>
              <p className="mt-0.5 text-[8px] text-[#748396]">
                {t.preview.company1}
              </p>
              <div className="mt-2 space-y-1">
                <i className="block h-1 w-full rounded bg-[#e8edf0]" />
                <i className="block h-1 w-[88%] rounded bg-[#e8edf0]" />
              </div>
              <p className="mt-3 text-[9px] font-semibold">{t.preview.role2}</p>
              <p className="mt-0.5 text-[8px] text-[#748396]">
                {t.preview.company2}
              </p>
            </section>
            <section className="border-t border-[#e4e9ed] pt-3">
              <p className="text-[8px] font-bold tracking-[.18em] text-[#218c79]">
                {t.preview.education}
              </p>
              <p className="mt-1.5 text-[8.5px] font-semibold">
                {t.preview.edu1}
              </p>
              <p className="text-[7.5px] text-[#748396]">{t.preview.edu2}</p>
            </section>
          </div>
        </div>
      ) : (
        <>
          <div
            className={cn(
              "absolute inset-y-0 left-0 w-1.5",
              isAts ? "bg-zinc-900" : "bg-[#36B69A]",
            )}
          />
          <div className={cn("p-7 sm:p-8", isAts && "text-center")}>
            <div
              className={cn(
                "border-b pb-4",
                isAts ? "border-zinc-800" : "border-[#e4e9ed]",
              )}
            >
              <p className="text-[21px] font-bold tracking-tight text-[#122B45]">
                {t.preview.name}
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[.17em] text-[#748396]">
                {t.preview.role}
              </p>
              <div
                className={cn(
                  "mt-3 flex flex-wrap gap-3 text-[8px] text-[#748396]",
                  isAts && "justify-center",
                )}
              >
                <span>name@email.com</span>
                <span>{t.preview.location}</span>
                <span>linkedin.com/in/...</span>
              </div>
            </div>

            <section className={cn("mt-4", isAts && "text-left")}>
              <p
                className={cn(
                  "text-[8px] font-bold tracking-[.18em]",
                  isAts ? "text-zinc-900" : "text-[#218c79]",
                )}
              >
                {t.preview.profile}
              </p>
              <p className="mt-1.5 text-[9px] leading-relaxed text-[#536273]">
                {t.preview.summary}
              </p>
            </section>

            <section className={cn("mt-4", isAts && "text-left")}>
              <p
                className={cn(
                  "text-[8px] font-bold tracking-[.18em]",
                  isAts ? "text-zinc-900" : "text-[#218c79]",
                )}
              >
                {t.preview.exp}
              </p>
              <p className="mt-2 text-[9px] font-semibold">{t.preview.role1}</p>
              <p className="mt-0.5 text-[8px] text-[#748396]">
                {t.preview.company1}
              </p>
              <div className="mt-2 space-y-1">
                <i className="block h-1 w-full rounded bg-[#e8edf0]" />
                <i className="block h-1 w-[91%] rounded bg-[#e8edf0]" />
                <i className="block h-1 w-[75%] rounded bg-[#e8edf0]" />
              </div>
              <p className="mt-3 text-[9px] font-semibold">{t.preview.role2}</p>
              <p className="mt-0.5 text-[8px] text-[#748396]">
                {t.preview.company2}
              </p>
            </section>

            <div
              className={cn(
                "mt-5 grid grid-cols-2 gap-5 border-t border-[#e4e9ed] pt-4",
                isAts && "text-left",
              )}
            >
              <div>
                <p
                  className={cn(
                    "text-[8px] font-bold tracking-[.18em]",
                    isAts ? "text-zinc-900" : "text-[#218c79]",
                  )}
                >
                  {t.preview.education}
                </p>
                <p className="mt-1.5 text-[8.5px] font-semibold">
                  {t.preview.edu1}
                </p>
                <p className="text-[7.5px] text-[#748396]">{t.preview.edu2}</p>
              </div>
              <div>
                <p
                  className={cn(
                    "text-[8px] font-bold tracking-[.18em]",
                    isAts ? "text-zinc-900" : "text-[#218c79]",
                  )}
                >
                  {t.preview.skills}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {["Research", "Figma", "Strategy"].map((s) => (
                    <span
                      key={s}
                      className={cn(
                        "rounded-sm px-1.5 py-0.5 text-[7px]",
                        isAts
                          ? "border border-zinc-300 text-zinc-700"
                          : "bg-[#eef5f3] text-[#365b56]",
                      )}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {isCorporate && (
        <div className="grid grid-cols-12 gap-5 p-6">
          <div className="col-span-4 space-y-3 border-r border-[#e4e9ed] pr-3">
            <div>
              <p className="text-[7.5px] font-bold tracking-[.16em] text-[#122B45]">
                {t.preview.skills}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {["Figma", "Research", "Strategy"].map((s) => (
                  <span
                    key={s}
                    className="rounded-sm bg-[#eef5f3] px-1.5 py-0.5 text-[7px] text-[#122B45]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[7.5px] font-bold tracking-[.16em] text-[#122B45]">
                {t.preview.education}
              </p>
              <p className="mt-1.5 text-[8px] font-semibold">
                {t.preview.edu1}
              </p>
              <p className="text-[7px] text-[#748396]">{t.preview.edu2}</p>
            </div>
          </div>
          <div className="col-span-8 space-y-4">
            <section>
              <p className="text-[8px] font-bold tracking-[.18em] text-[#122B45]">
                {t.preview.profile}
              </p>
              <p className="mt-1 text-[9px] leading-relaxed text-[#536273]">
                {t.preview.summary}
              </p>
            </section>
            <section>
              <p className="text-[8px] font-bold tracking-[.18em] text-[#122B45]">
                {t.preview.exp}
              </p>
              <p className="mt-1.5 text-[9px] font-semibold">
                {t.preview.role1}
              </p>
              <p className="text-[8px] text-[#748396]">{t.preview.company1}</p>
              <div className="mt-1.5 space-y-1">
                <i className="block h-1 w-full rounded bg-[#e8edf0]" />
                <i className="block h-1 w-[84%] rounded bg-[#e8edf0]" />
              </div>
              <p className="mt-2.5 text-[9px] font-semibold">
                {t.preview.role2}
              </p>
              <p className="text-[8px] text-[#748396]">{t.preview.company2}</p>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

export function KariyolLanding() {
  const language = useSettingsStore((s) => s.settings.uiLanguage);
  const setLanguage = useSettingsStore((s) => s.setUILanguage);
  const theme = useSettingsStore((s) => s.settings.theme);
  const setThemePreference = useSettingsStore((s) => s.setThemePreference);
  const t = content[language];

  const [heroTemplate, setHeroTemplate] = React.useState<TemplateId>(
    "modern-professional",
  );
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const toggleTheme = () => {
    void setThemePreference(theme === "dark" ? "light" : "dark");
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const headerOffset = 72;
    const destination = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerOffset,
    );

    // Native scrolling starts immediately and avoids the delayed, heavy custom easing.
    window.scrollTo({
      top: destination,
      behavior: prefersReduced ? "auto" : "smooth",
    });

    if (window.location.hash !== href) {
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-background pt-[68px] text-foreground">
      {/* Fixed Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/75 bg-background/90 backdrop-blur-md shadow-[0_1px_2px_rgba(18,43,69,0.03)]">
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-2 px-3 sm:gap-5 sm:px-8">
          <Link href="/" aria-label="Kariyol home" className="shrink-0">
            <Logo size="md" />
          </Link>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex"
            aria-label="Main navigation"
          >
            <a
              className="transition-colors hover:text-foreground whitespace-nowrap"
              href="#features"
              onClick={(e) => scrollToSection(e, "#features")}
            >
              {t.nav.features}
            </a>
            <a
              className="transition-colors hover:text-foreground whitespace-nowrap"
              href="#templates"
              onClick={(e) => scrollToSection(e, "#templates")}
            >
              {t.nav.templates}
            </a>
            <a
              className="transition-colors hover:text-foreground whitespace-nowrap"
              href="#ai"
              onClick={(e) => scrollToSection(e, "#ai")}
            >
              {t.nav.ai}
            </a>
            <a
              className="transition-colors hover:text-foreground whitespace-nowrap"
              href="#privacy"
              onClick={(e) => scrollToSection(e, "#privacy")}
            >
              {t.nav.privacy}
            </a>
            <a
              className="transition-colors hover:text-foreground whitespace-nowrap"
              href="#faq"
              onClick={(e) => scrollToSection(e, "#faq")}
            >
              {t.nav.faq}
            </a>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground lg:hidden"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-label={
                language === "tr"
                  ? mobileNavOpen
                    ? "Menüyü kapat"
                    : "Menüyü aç"
                  : mobileNavOpen
                    ? "Close navigation"
                    : "Open navigation"
              }
              aria-expanded={mobileNavOpen}
              aria-controls="landing-mobile-navigation"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 px-2 sm:px-2.5"
              onClick={() => void setLanguage(language === "tr" ? "en" : "tr")}
              aria-label={
                language === "tr"
                  ? "Switch language to English"
                  : "Dili Türkçe yap"
              }
            >
              <Globe2 className="mr-1.5 h-4 w-4 text-brand-teal" />
              {language.toUpperCase()}
            </Button>
            <Button
              asChild
              size="sm"
              className="h-9 w-9 p-0 sm:h-10 sm:w-auto sm:px-4 whitespace-nowrap"
            >
              <Link href="/dashboard" aria-label={t.nav.open}>
                <span className="hidden sm:inline">{t.nav.open}</span>
                <ArrowRight className="h-4 w-4 sm:ml-2" />
              </Link>
            </Button>
          </div>
        </div>
        {mobileNavOpen && (
          <nav
            id="landing-mobile-navigation"
            className="absolute left-0 right-0 top-full border-b border-border/75 bg-background/95 px-4 py-3 shadow-sm backdrop-blur-md lg:hidden"
            aria-label={language === "tr" ? "Ana menü" : "Main navigation"}
          >
            <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-1">
              {(
                [
                  ["#features", t.nav.features],
                  ["#templates", t.nav.templates],
                  ["#ai", t.nav.ai],
                  ["#privacy", t.nav.privacy],
                  ["#faq", t.nav.faq],
                ] as const
              ).map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(event) => {
                    scrollToSection(event, href);
                    setMobileNavOpen(false);
                  }}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[560px] w-[760px] rounded-full bg-brand-teal-soft/75 blur-3xl dark:bg-brand-teal/10" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-[320px] w-[420px] rounded-full bg-brand-blue-soft/60 blur-3xl dark:bg-brand-blue/10" />

        <div className="relative mx-auto grid min-w-0 grid-cols-1 max-w-[1280px] items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_.98fr] lg:gap-14 lg:py-22">
          <div className="w-full min-w-0 max-w-[600px]">
            <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-brand-teal/25 bg-brand-teal-soft px-3.5 py-1.5 text-xs font-semibold text-primary dark:bg-brand-teal/15 dark:text-foreground">
              <ShieldCheck className="h-4 w-4 text-brand-teal" />
              {t.hero.eyebrow}
            </div>

            <h1 className="whitespace-pre-line break-words font-display text-[40px] font-semibold leading-[1.06] tracking-[-.045em] text-primary dark:text-foreground sm:break-normal sm:text-[56px] lg:text-[64px]">
              {t.hero.title}
            </h1>

            <p className="mt-6 max-w-[540px] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {t.hero.desc}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-6 text-sm shadow-sm">
                <Link href="/dashboard?create=1">
                  {t.hero.create}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 border-border bg-card/70 px-6 text-sm"
              >
                <a
                  href="#templates"
                  onClick={(e) => scrollToSection(e, "#templates")}
                >
                  {t.hero.explore}
                  <ArrowDown className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <p className="mt-5 flex max-w-xl items-start gap-2 text-sm font-medium text-primary dark:text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
              <span>{t.hero.freeLine}</span>
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              {t.hero.chips.map((chip) => (
                <span key={chip} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand-teal" />
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Resume Stage */}
          <div className="relative mx-auto w-full max-w-[510px] space-y-4">
            <div className="relative px-3 py-4 sm:px-8 sm:py-6">
              <div className="absolute inset-0 rounded-[2rem] border border-brand-teal/20 bg-gradient-to-br from-brand-teal-soft/85 via-card/50 to-brand-blue-soft/75 dark:from-brand-teal/15 dark:via-card/40 dark:to-brand-blue/15" />
              <div className="absolute -left-1 top-12 z-10 hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium shadow-lg sm:flex">
                <LockKeyhole className="h-4 w-4 text-brand-teal" />
                {t.hero.localBadge}
              </div>

              <div className="relative py-4 sm:py-6">
                <HeroResumeCard templateId={heroTemplate} t={t} />
              </div>

              <div className="absolute -bottom-1 right-1 z-10 flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium shadow-lg">
                <FileDown className="h-4 w-4 text-brand-teal" />
                {t.hero.pdfBadge}
              </div>
            </div>

            {/* Interactive Mini Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
              <span className="mr-1 text-[11px] font-medium text-muted-foreground">
                {t.hero.tryStyle}
              </span>
              {HERO_PREVIEW_TEMPLATES.map((tpl) => {
                const active = heroTemplate === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setHeroTemplate(tpl.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-[11px] font-semibold transition-all",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-card text-muted-foreground hover:border-brand-teal/50 hover:text-foreground",
                    )}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlights Strip */}
      <section className="border-b border-border/60 bg-card/65">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-y divide-border/60 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {t.stats.map((item) => (
            <div key={item.label} className="px-5 py-6 sm:px-7 sm:py-7">
              <p className="font-display text-2xl font-semibold tracking-tight text-primary dark:text-brand-teal sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className="scroll-mt-20 border-b border-border/60">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-22">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[.18em] text-brand-teal">
              {t.features.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary dark:text-foreground sm:text-4xl">
              {t.features.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.features.desc}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="cvora-card group p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-teal/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal transition-colors group-hover:bg-brand-teal group-hover:text-white dark:bg-brand-teal/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All 10 Templates Showcase */}
      <section
        id="templates"
        className="scroll-mt-20 border-b border-border/60 bg-card/45"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-22">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[.18em] text-brand-teal">
                {t.templates.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary dark:text-foreground sm:text-4xl">
                {t.templates.title}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                {t.templates.desc}
              </p>
            </div>
            <Link
              href="/dashboard#template-gallery-title"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:text-brand-teal dark:text-foreground dark:hover:text-brand-teal sm:self-auto"
            >
              {t.templates.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {TEMPLATES.map((tpl) => (
              <Link
                key={tpl.id}
                href={`/dashboard?template=${tpl.id}`}
                className="group min-w-0"
              >
                <div className="aspect-[0.78] overflow-hidden rounded-xl border border-border bg-white shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:border-brand-teal/55 group-hover:shadow-md">
                  <TemplateSchematic
                    id={tpl.id}
                    className="!h-full !rounded-none !border-0 !shadow-none !p-3.5"
                  />
                </div>
                <p className="mt-3 truncate text-sm font-semibold text-foreground group-hover:text-brand-teal">
                  {tpl.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {tpl.tag[language]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kariyol AI Spotlight */}
      <section id="ai" className="scroll-mt-20 border-b border-border/60">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-22 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-teal/25 bg-brand-teal-soft px-3.5 py-1.5 text-xs font-semibold text-primary dark:bg-brand-teal/15 dark:text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
              {t.ai.eyebrow}
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-primary dark:text-foreground sm:text-4xl">
              {t.ai.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              {t.ai.desc}
            </p>

            <div className="mt-7 space-y-4">
              {t.ai.points.map(([title, desc]) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal-soft text-brand-teal dark:bg-brand-teal/15">
                    <Wand2 className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-brand-teal/25 bg-brand-teal-soft/50 p-3.5 text-xs leading-relaxed text-primary dark:bg-brand-teal/10 dark:text-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
              <span>{t.ai.privacyNote}</span>
            </div>

            <div className="mt-7">
              <Button asChild size="lg" className="h-11 px-5 text-sm">
                <Link href="/dashboard">
                  {t.ai.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Honest Interface Preview Card */}
          <div className="cvora-card overflow-hidden p-5 sm:p-6 shadow-md">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-teal-soft text-brand-teal">
                  <Sparkles className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  Kariyol AI
                </span>
              </div>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10.5px] font-medium text-muted-foreground">
                {t.ai.mockBadge}
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              <div className="rounded-lg border border-border bg-muted/40 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {t.ai.mockBeforeLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {t.ai.mockBefore}
                </p>
              </div>

              <div className="rounded-lg border border-brand-teal/40 bg-brand-teal-soft/45 p-3.5 dark:bg-brand-teal/10">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-teal">
                  {t.ai.mockAfterLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  {t.ai.mockAfter}
                </p>
              </div>

              <p className="text-[11.5px] text-muted-foreground">
                {t.ai.mockTitle}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                  <Check className="h-3.5 w-3.5" />
                  {t.ai.mockAccept}
                </span>
                <span className="inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground">
                  {t.ai.mockEdit}
                </span>
                <span className="inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  {t.ai.mockReject}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how"
        className="scroll-mt-20 border-b border-border/60 bg-card/35"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-bold tracking-[.18em] text-brand-teal">
            {t.how.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary dark:text-foreground sm:text-4xl">
            {t.how.title}
          </h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3 md:gap-0">
            {t.how.steps.map((step, i) => (
              <div
                key={step.title}
                className={cn(
                  "relative flex gap-4 py-1 md:pr-8",
                  i > 0 && "md:border-l md:border-border md:pl-8",
                )}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-teal-soft text-sm font-bold text-primary dark:bg-brand-teal/20 dark:text-brand-teal">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-[300px] text-sm leading-6 text-muted-foreground">
                    {step.desc}
                  </p>
                </div>
                {i < 2 && (
                  <ArrowRight className="absolute right-3 top-3 hidden h-4 w-4 text-brand-teal/70 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Band */}
      <section
        id="privacy"
        className="scroll-mt-20 bg-[#122B45] text-white dark:border-y dark:border-border dark:bg-[#0D1E31]"
      >
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#70d7bd]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-5 max-w-md font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.privacy.title}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/75">
              {t.privacy.desc}
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-3">
            {t.privacy.benefits.map((benefit, i) => {
              const Icon = [LockKeyhole, FilePlus2, ShieldCheck][i]!;
              return (
                <div
                  key={benefit.title}
                  className="border-t border-white/20 pt-4"
                >
                  <Icon className="h-5 w-5 text-[#70d7bd]" />
                  <h3 className="mt-4 text-sm font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-white/70">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-20 border-b border-border/60">
        <div className="mx-auto max-w-[920px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[.18em] text-brand-teal">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary dark:text-foreground sm:text-4xl">
              {t.faq.title}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card shadow-sm">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-accent/40 sm:px-6"
                  >
                    <span className="text-sm font-semibold text-foreground sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                        isOpen && "rotate-180 text-brand-teal",
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-b border-border/70 bg-card/55">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-primary dark:text-foreground">
                {t.final.title}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
                {t.final.desc}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="h-11 w-full sm:w-auto">
              <Link href="/dashboard?create=1">
                {t.final.primary}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 w-full sm:w-auto"
            >
              <Link href="/dashboard">{t.final.secondary}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2.5 lg:col-span-2">
              <Logo size="sm" />
              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
                {t.footer.slogan}
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                {t.footer.badge}
              </span>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.footer.product}
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <a
                    href="#features"
                    onClick={(e) => scrollToSection(e, "#features")}
                    className="hover:text-foreground"
                  >
                    {t.nav.features}
                  </a>
                </li>
                <li>
                  <a
                    href="#templates"
                    onClick={(e) => scrollToSection(e, "#templates")}
                    className="hover:text-foreground"
                  >
                    {t.nav.templates}
                  </a>
                </li>
                <li>
                  <a
                    href="#ai"
                    onClick={(e) => scrollToSection(e, "#ai")}
                    className="hover:text-foreground"
                  >
                    {t.nav.ai}
                  </a>
                </li>
                <li>
                  <Link href="/settings" className="hover:text-foreground">
                    {t.footer.settings}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t.footer.privacy}
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {t.footer.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex w-full items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
                    <span>{item}</span>
                  </li>
                ))}
                <li>
                  <Link href="/privacy" className="font-medium text-brand-teal hover:underline">
                    {t.footer.notice}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

import type { TemplateId, UILanguage } from "./schema";

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tag: Record<UILanguage, string>;
  description: Record<UILanguage, string>;
  defaultAccent: string;
  supportsAccent: boolean;
  fontProfile: "serif" | "sans" | "display";
  layout:
    | "single"
    | "sidebar-right"
    | "centered"
    | "swiss-grid"
    | "sidebar-left"
    | "academic"
    | "banner-left"
    | "timeline"
    | "nordic"
    | "compact";
}

export const ACCENT_PRESETS = [
  { name: "Kariyol Navy", value: "#122B45" },
  { name: "Royal Blue", value: "#1e3a8a" },
  { name: "Teal", value: "#0d9488" },
  { name: "Slate", value: "#334155" },
  { name: "Obsidian", value: "#18181b" },
  { name: "Burgundy", value: "#7f1d1d" },
  { name: "Forest", value: "#14532d" },
] as const;

export const TEMPLATES: TemplateMeta[] = [
  {
    id: "ats-classic",
    name: "ATS Classic",
    tag: { tr: "ATS odaklı", en: "ATS-oriented" },
    description: {
      tr: "Tek sütunlu, yalın ve otomatik tarama sistemlerini gözeten klasik düzen.",
      en: "A clean single-column layout designed with automated screening in mind.",
    },
    defaultAccent: "#18181b",
    supportsAccent: false,
    fontProfile: "serif",
    layout: "single",
  },
  {
    id: "modern-professional",
    name: "Modern Professional",
    tag: { tr: "İki Sütun", en: "Two-Column" },
    description: {
      tr: "Net sol içerik ve düzenli sağ bilgi sütunu ile çağdaş kurumsal görünüm.",
      en: "Balanced main narrative with a crisp right sidebar for skills and details.",
    },
    defaultAccent: "#1e3a8a",
    supportsAccent: true,
    fontProfile: "sans",
    layout: "sidebar-right",
  },
  {
    id: "executive",
    name: "Executive",
    tag: { tr: "Yönetici", en: "Leadership" },
    description: {
      tr: "Ortalanmış serif başlık, dengeli boşluklar ve üst düzey yönetici duruşu.",
      en: "Centered serif masthead, generous margins, refined leadership hierarchy.",
    },
    defaultAccent: "#18181b",
    supportsAccent: true,
    fontProfile: "serif",
    layout: "centered",
  },
  {
    id: "minimal",
    name: "Minimal",
    tag: { tr: "İsviçre Grid", en: "Swiss Grid" },
    description: {
      tr: "Sol başlık kolonu, ince ayraçlar ve zamansız minimalist tipografi.",
      en: "Left label rail, hairline dividers, and restrained Swiss typography.",
    },
    defaultAccent: "#18181b",
    supportsAccent: true,
    fontProfile: "sans",
    layout: "swiss-grid",
  },
  {
    id: "creative",
    name: "Creative",
    tag: { tr: "Koyu Kenarlık", en: "Contrast Rail" },
    description: {
      tr: "Koyu sol panel, monogram rozeti ve güçlü tipografik kontrast.",
      en: "Deep contrast sidebar, monogram badge, and expressive modern spacing.",
    },
    defaultAccent: "#0f766e",
    supportsAccent: true,
    fontProfile: "display",
    layout: "sidebar-left",
  },
  {
    id: "academic",
    name: "Academic",
    tag: { tr: "Akademik", en: "Scholarly" },
    description: {
      tr: "Eğitim odaklı sıralama, serif metin ve akademik başvuru standardı.",
      en: "Education-first scholarly structure with crisp serif small-caps headings.",
    },
    defaultAccent: "#18181b",
    supportsAccent: false,
    fontProfile: "serif",
    layout: "academic",
  },
  {
    id: "corporate",
    name: "Corporate",
    tag: { tr: "Kurumsal", en: "Professional" },
    description: {
      tr: "Koyu lacivert üst başlık bandı ve sol bilgi sütunuyla güçlü kurumsal duruş.",
      en: "Deep navy full-width header band with a structured left info rail.",
    },
    defaultAccent: "#122B45",
    supportsAccent: true,
    fontProfile: "sans",
    layout: "banner-left",
  },
  {
    id: "timeline",
    name: "Timeline",
    tag: { tr: "Zaman Çizelgesi", en: "Career Path" },
    description: {
      tr: "Kariyer gelişimini dikey zaman çizgisi ve düğümlerle öne çıkaran modern düzen.",
      en: "Vertical chronological spine with milestone nodes for career progression.",
    },
    defaultAccent: "#0d9488",
    supportsAccent: true,
    fontProfile: "display",
    layout: "timeline",
  },
  {
    id: "nordic",
    name: "Nordic",
    tag: { tr: "Ferah İkili", en: "Airy Split" },
    description: {
      tr: "Yumuşak tonlu geniş üst alan ve dengeli iki sütunlu sade Avrupa tasarımı.",
      en: "Soft-tinted airy header paired with a balanced European two-column body.",
    },
    defaultAccent: "#334155",
    supportsAccent: true,
    fontProfile: "sans",
    layout: "nordic",
  },
  {
    id: "compact",
    name: "Compact",
    tag: { tr: "Yoğun Tek Sayfa", en: "High Density" },
    description: {
      tr: "Sıkı aralıklar ve net iki sütunla deneyimli adaylar için tek sayfa odaklı düzen.",
      en: "Tight margins and crisp two-column grid built to fit rich experience cleanly.",
    },
    defaultAccent: "#1e3a8a",
    supportsAccent: true,
    fontProfile: "sans",
    layout: "compact",
  },
];

export function getTemplateMeta(id: TemplateId): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]!;
}

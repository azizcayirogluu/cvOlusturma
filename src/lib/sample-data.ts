import {
  DEFAULT_SECTION_ORDER,
  type CVData,
  type CVLanguage,
  type CVRecord,
  type TemplateId,
} from "./schema";
import { getTemplateMeta } from "./templates";
import { generateId } from "./utils";

export function getSampleCVData(lang: CVLanguage): CVData {
  if (lang === "tr") {
    return {
      personal: {
        fullName: "Deniz Yılmaz",
        jobTitle: "Kıdemli Ürün Mühendisi",
        email: "deniz.yilmaz@ornek.dev",
        phone: "+90 532 418 29 10",
        location: "İstanbul, Türkiye",
        website: "denizyilmaz.dev",
        linkedin: "linkedin.com/in/denizyilmaz",
        github: "github.com/denizyilmaz",
      },
      summary:
        "8+ yıldır yüksek trafikli SaaS ürünleri ve tasarım sistemleri geliştiren ürün odaklı yazılım mühendisi. React, TypeScript ve erişilebilir arayüz mimarisi konularında derin uzmanlığa sahip; mühendislik kalitesini kullanıcı deneyimi ve ölçülebilir iş etkisiyle birleştirir.",
      jobPosting: "",
      experience: [
        {
          id: generateId(),
          position: "Kıdemli Frontend Mühendisi",
          company: "Kuzey Teknoloji A.Ş.",
          location: "İstanbul, Türkiye",
          startDate: "2022-03",
          endDate: "",
          current: true,
          description:
            "Kurumsal finans platformunun çekirdek web arayüzü ve bileşen kütüphanesi ekibine teknik liderlik yaptım.",
          highlights: [
            "Tasarım sistemini 4 ürün ekibinde ortaklaştırarak arayüz geliştirme hızını %38 artırdım.",
            "Kritik raporlama ekranlarında paket boyutunu %44 küçülterek ilk yükleme süresini 1,2 saniyenin altına indirdim.",
            "Otomatik erişilebilirlik ve görsel regresyon testleriyle üretim hata oranını yarıya düşürdüm.",
          ],
        },
        {
          id: generateId(),
          position: "Yazılım Mühendisi",
          company: "Rota Dijital",
          location: "Ankara, Türkiye",
          startDate: "2019-06",
          endDate: "2022-02",
          current: false,
          description:
            "B2B analitik paneli ve gerçek zamanlı iş akışı araçlarını uçtan uca tasarladım ve geliştirdim.",
          highlights: [
            "React ve TypeScript tabanlı modüler editör mimarisi ile 25.000+ aylık aktif kullanıcıya hizmet verdim.",
            "İstemci taraflı önbellekleme katmanı geliştirerek API çağrı hacmini %31 azalttım.",
          ],
        },
      ],
      education: [
        {
          id: generateId(),
          school: "İstanbul Teknik Üniversitesi",
          degree: "Lisans",
          field: "Bilgisayar Mühendisliği",
          location: "İstanbul",
          startDate: "2014-09",
          endDate: "2018-06",
          current: false,
          gpa: "3.58 / 4.00",
          description: "Bitirme projesi: Tarayıcı içi yerel veri senkronizasyon protokolü.",
        },
      ],
      skills: [
        { id: generateId(), name: "TypeScript", category: "Geliştirme", level: "expert" },
        { id: generateId(), name: "React & Next.js", category: "Geliştirme", level: "expert" },
        { id: generateId(), name: "Tailwind CSS", category: "Arayüz", level: "expert" },
        { id: generateId(), name: "Tasarım Sistemleri", category: "Arayüz", level: "advanced" },
        { id: generateId(), name: "Node.js", category: "Altyapı", level: "advanced" },
        { id: generateId(), name: "PostgreSQL", category: "Altyapı", level: "intermediate" },
        { id: generateId(), name: "Vitest & Playwright", category: "Kalite", level: "advanced" },
        { id: generateId(), name: "Erişilebilirlik (WCAG)", category: "Kalite", level: "advanced" },
      ],
      languages: [
        { id: generateId(), name: "Türkçe", proficiency: "native", description: "" },
        { id: generateId(), name: "İngilizce", proficiency: "c1", description: "" },
        { id: generateId(), name: "Almanca", proficiency: "a2", description: "" },
      ],
      certifications: [
        {
          id: generateId(),
          name: "AWS Certified Cloud Practitioner",
          issuer: "Amazon Web Services",
          date: "2023-11",
          expiryDate: "",
          credentialId: "AWS-CP-94821",
          url: "",
          description: "",
        },
        {
          id: generateId(),
          name: "W3C Web Accessibility Specialist",
          issuer: "W3Cx",
          date: "2022-05",
          expiryDate: "",
          credentialId: "W3C-4410",
          url: "",
          description: "",
        },
      ],
      projects: [
        {
          id: generateId(),
          name: "Atlas UI",
          role: "Oluşturucu",
          url: "github.com/denizyilmaz/atlas-ui",
          startDate: "2023-01",
          endDate: "2024-04",
          technologies: "React, TypeScript, Radix UI, Tailwind CSS",
          description:
            "Klavye navigasyonu ve karanlık mod odaklı açık kaynak bileşen koleksiyonu.",
        },
        {
          id: generateId(),
          name: "NotDefter",
          role: "Geliştirici",
          url: "notdefter.app",
          startDate: "2021-08",
          endDate: "2022-12",
          technologies: "Next.js, IndexedDB, Dexie.js",
          description:
            "Çevrimdışı çalışan, gizlilik odaklı yerel markdown not uygulaması.",
        },
      ],
      customSections: [
        {
          id: generateId(),
          title: "Topluluk ve Konuşmalar",
          items: [
            {
              id: generateId(),
              title: "İstanbul Web Konferansı — Konuşmacı",
              subtitle: "Tasarım Sistemlerinde Performans ve Erişilebilirlik",
              date: "2024-05",
              description: "300+ katılımcıya yönelik pratik mimari oturumu.",
            },
          ],
        },
      ],
      sectionOrder: [...DEFAULT_SECTION_ORDER],
      sectionVisibility: {
        summary: true,
        experience: true,
        education: true,
        skills: true,
        languages: true,
        certifications: true,
        projects: true,
        custom: true,
      },
    };
  }

  return {
    personal: {
      fullName: "Daniel Mercer",
      jobTitle: "Senior Product Engineer",
      email: "daniel.mercer@example.dev",
      phone: "+44 20 7946 0821",
      location: "London, UK",
      website: "danielmercer.dev",
      linkedin: "linkedin.com/in/danielmercer",
      github: "github.com/danielmercer",
    },
    summary:
      "Product-minded software engineer with 8+ years of experience shipping high-craft SaaS applications and design systems. Specializes in React, TypeScript, and resilient client-side architecture, bridging engineering rigor with calm, intuitive user experiences.",
    jobPosting: "",
    experience: [
      {
        id: generateId(),
        position: "Senior Frontend Engineer",
        company: "Northstar Systems",
        location: "London, UK",
        startDate: "2022-03",
        endDate: "",
        current: true,
        description:
          "Led architecture for the core billing workspace and multi-product design system serving enterprise teams.",
        highlights: [
          "Unified component primitives across four product squads, accelerating UI delivery velocity by 38%.",
          "Cut core reporting bundle size by 44%, bringing Largest Contentful Paint under 1.2s.",
          "Introduced automated accessibility and visual checks, halving production UI regressions.",
        ],
      },
      {
        id: generateId(),
        position: "Software Engineer",
        company: "Harbor Analytics",
        location: "Edinburgh, UK",
        startDate: "2019-06",
        endDate: "2022-02",
        current: false,
        description:
          "Designed and delivered collaborative analytics views and workflow tooling from concept to general availability.",
        highlights: [
          "Built a modular React and TypeScript canvas serving 25,000+ monthly active users.",
          "Engineered an offline-tolerant caching layer that reduced redundant API traffic by 31%.",
        ],
      },
    ],
    education: [
      {
        id: generateId(),
        school: "University of Edinburgh",
        degree: "BSc (Hons)",
        field: "Computer Science",
        location: "Edinburgh, UK",
        startDate: "2014-09",
        endDate: "2018-06",
        current: false,
        gpa: "First Class Honours",
        description: "Dissertation: Conflict-free local state synchronization in web browsers.",
      },
    ],
    skills: [
      { id: generateId(), name: "TypeScript", category: "Engineering", level: "expert" },
      { id: generateId(), name: "React & Next.js", category: "Engineering", level: "expert" },
      { id: generateId(), name: "Tailwind CSS", category: "Interface", level: "expert" },
      { id: generateId(), name: "Design Systems", category: "Interface", level: "advanced" },
      { id: generateId(), name: "Node.js", category: "Platform", level: "advanced" },
      { id: generateId(), name: "PostgreSQL", category: "Platform", level: "intermediate" },
      { id: generateId(), name: "Vitest & Playwright", category: "Quality", level: "advanced" },
      { id: generateId(), name: "Accessibility (WCAG)", category: "Quality", level: "advanced" },
    ],
    languages: [
      { id: generateId(), name: "English", proficiency: "native", description: "" },
      { id: generateId(), name: "French", proficiency: "b2", description: "" },
      { id: generateId(), name: "German", proficiency: "a2", description: "" },
    ],
    certifications: [
      {
        id: generateId(),
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        date: "2023-11",
        expiryDate: "",
        credentialId: "AWS-CP-94821",
        url: "",
        description: "",
      },
      {
        id: generateId(),
        name: "W3C Web Accessibility Specialist",
        issuer: "W3Cx",
        date: "2022-05",
        expiryDate: "",
        credentialId: "W3C-4410",
        url: "",
        description: "",
      },
    ],
    projects: [
      {
        id: generateId(),
        name: "Atlas UI",
        role: "Creator",
        url: "github.com/danielmercer/atlas-ui",
        startDate: "2023-01",
        endDate: "2024-04",
        technologies: "React, TypeScript, Radix UI, Tailwind CSS",
        description:
          "Open-source accessible component library focused on keyboard ergonomics and theme consistency.",
      },
      {
        id: generateId(),
        name: "LocalDesk",
        role: "Author",
        url: "localdesk.app",
        startDate: "2021-08",
        endDate: "2022-12",
        technologies: "Next.js, IndexedDB, Dexie.js",
        description:
          "Privacy-first offline markdown workspace storing documents strictly on-device.",
      },
    ],
    customSections: [
      {
        id: generateId(),
        title: "Speaking & Community",
        items: [
          {
            id: generateId(),
            title: "London Web Conf — Speaker",
            subtitle: "Performance & Accessibility in Modern Design Systems",
            date: "2024-05",
            description: "Practical architecture session attended by 300+ engineers.",
          },
        ],
      },
    ],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    sectionVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      languages: true,
      certifications: true,
      projects: true,
      custom: true,
    },
  };
}

export function createSampleCVRecord(
  lang: CVLanguage,
  templateId: TemplateId = "modern-professional"
): CVRecord {
  const now = new Date().toISOString();
  const meta = getTemplateMeta(templateId);
  return {
    id: generateId(),
    title:
      lang === "tr"
        ? "Deniz Yılmaz — Örnek CV"
        : "Daniel Mercer — Sample CV",
    language: lang,
    templateId,
    accentColor: meta.defaultAccent,
    data: getSampleCVData(lang),
    createdAt: now,
    updatedAt: now,
  };
}
